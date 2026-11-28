"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEMO_ACCOUNTS,
  INITIAL_DRIVERS,
  INITIAL_FARE_RULES,
  LOCAL_LANDMARKS,
} from "@/lib/mockData";
import { calculateFare, fetchOSRMRoute } from "@/lib/routing";
import {
  AuthUser,
  Driver,
  FareRules,
  LatLng,
  RideType,
  Trip,
  TripStatus,
  UserRole,
} from "@/lib/types";

interface TodaContextValue {
  currentUser: AuthUser | null;
  signIn: (
    identifier: string,
    password: string,
    chosenRole?: UserRole
  ) => string | null;
  signOut: () => void;
  role: UserRole;
  setRole: (role: UserRole) => void;

  // Map & Booking Inputs
  pickup: LatLng;
  dropoff: LatLng;
  setPickup: (pt: LatLng) => void;
  setDropoff: (pt: LatLng) => void;
  pinTarget: "pickup" | "dropoff";
  setPinTarget: (target: "pickup" | "dropoff") => void;
  landmarkNote: string;
  setLandmarkNote: (note: string) => void;
  rideType: RideType;
  setRideType: (type: RideType) => void;
  hasCargo: boolean;
  setHasCargo: (val: boolean) => void;

  // Routing & Fare
  routeCoords: [number, number][];
  distanceKm: number;
  durationMin: number;
  isRouting: boolean;
  estimatedFare: number;
  fareRules: FareRules;
  updateFareRules: (patch: Partial<FareRules>) => void;

  // Drivers & Demo Mode
  drivers: Driver[];
  currentDriverId: string;
  setCurrentDriverId: (id: string) => void;
  toggleDriverOnline: (driverId: string) => void;
  toggleDriverVerified: (driverId: string) => void;
  demoMode: boolean;
  setDemoMode: (val: boolean) => void;

  // Trip State Machine
  activeTrip: Trip | null;
  tripHistory: Trip[];
  bookTricycle: () => void;
  acceptTrip: (driverId: string) => void;
  declineTrip: () => void;
  advanceTripStatus: () => void;
  resetTrip: () => void;
}

const TodaContext = createContext<TodaContextValue | null>(null);

export function TodaProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [role, setRole] = useState<UserRole>("passenger");

  const [pickup, setPickup] = useState<LatLng>({
    lat: LOCAL_LANDMARKS[0].lat,
    lng: LOCAL_LANDMARKS[0].lng,
    label: LOCAL_LANDMARKS[0].name,
  });
  const [dropoff, setDropoff] = useState<LatLng>({
    lat: LOCAL_LANDMARKS[1].lat,
    lng: LOCAL_LANDMARKS[1].lng,
    label: LOCAL_LANDMARKS[1].name,
  });
  const [pinTarget, setPinTarget] = useState<"pickup" | "dropoff">("pickup");
  const [landmarkNote, setLandmarkNote] = useState("Beside the sari-sari store");
  const [rideType, setRideType] = useState<RideType>("shared");
  const [hasCargo, setHasCargo] = useState(false);

  const [routeCoords, setRouteCoords] = useState<[number, number][]>([
    [LOCAL_LANDMARKS[0].lat, LOCAL_LANDMARKS[0].lng],
    [LOCAL_LANDMARKS[1].lat, LOCAL_LANDMARKS[1].lng],
  ]);
  const [distanceKm, setDistanceKm] = useState(1.2);
  const [durationMin, setDurationMin] = useState(5);
  const [isRouting, setIsRouting] = useState(false);

  const [fareRules, setFareRules] = useState<FareRules>(INITIAL_FARE_RULES);
  const [drivers, setDrivers] = useState<Driver[]>(INITIAL_DRIVERS);
  const [currentDriverId, setCurrentDriverId] = useState<string>(
    INITIAL_DRIVERS[0].id
  );
  const [demoMode, setDemoMode] = useState<boolean>(true);

  const [activeTrip, setActiveTrip] = useState<Trip | null>(null);
  const [tripHistory, setTripHistory] = useState<Trip[]>([]);

  // Fetch OSRM route whenever pickup or dropoff changes
  useEffect(() => {
    let cancelled = false;
    setIsRouting(true);
    fetchOSRMRoute(pickup, dropoff).then((res) => {
      if (cancelled) return;
      setRouteCoords(res.coordinates);
      setDistanceKm(res.distanceKm);
      setDurationMin(res.durationMin);
      setIsRouting(false);
    });
    return () => {
      cancelled = true;
    };
  }, [pickup, dropoff]);

  const estimatedFare = useMemo(
    () => calculateFare(distanceKm, rideType, hasCargo, fareRules),
    [distanceKm, rideType, hasCargo, fareRules]
  );

  // Simulated GPS movement along the route polyline when Demo Mode is active
  useEffect(() => {
    if (!demoMode || !activeTrip || !activeTrip.driverId) return;
    if (activeTrip.status !== "ongoing" && activeTrip.status !== "assigned") {
      return;
    }
    if (routeCoords.length < 2) return;

    let step = 0;
    const interval = setInterval(() => {
      step = (step + 1) % routeCoords.length;
      const [lat, lng] = routeCoords[step];
      setDrivers((prev) =>
        prev.map((d) =>
          d.id === activeTrip.driverId ? { ...d, lat, lng } : d
        )
      );
    }, 1200);

    return () => clearInterval(interval);
  }, [demoMode, activeTrip, routeCoords]);

  const updateFareRules = (patch: Partial<FareRules>) => {
    setFareRules((prev) => ({ ...prev, ...patch }));
  };

  const toggleDriverOnline = (driverId: string) => {
    setDrivers((prev) =>
      prev.map((d) =>
        d.id === driverId ? { ...d, isOnline: !d.isOnline } : d
      )
    );
  };

  const toggleDriverVerified = (driverId: string) => {
    setDrivers((prev) =>
      prev.map((d) =>
        d.id === driverId ? { ...d, isVerified: !d.isVerified } : d
      )
    );
  };

  const bookTricycle = () => {
    const newTrip: Trip = {
      id: `TRIP-${Math.floor(1000 + Math.random() * 9000)}`,
      passengerName: "Juan Dela Cruz",
      pickup,
      dropoff,
      landmarkNote,
      rideType,
      hasCargo,
      distanceKm,
      fare: estimatedFare,
      status: "searching",
      driverId: null,
      paymentMethod: "cash",
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setActiveTrip(newTrip);
  };

  const acceptTrip = (driverId: string) => {
    setActiveTrip((prev) =>
      prev && prev.status === "searching"
        ? { ...prev, status: "assigned", driverId }
        : prev
    );
  };

  const declineTrip = () => {
    setActiveTrip(null);
  };

  const advanceTripStatus = () => {
    setActiveTrip((prev) => {
      if (!prev) return null;
      const order: TripStatus[] = [
        "searching",
        "assigned",
        "arrived",
        "ongoing",
        "completed",
      ];
      const idx = order.indexOf(prev.status);
      if (idx === -1 || idx >= order.length - 1) return prev;
      const nextStatus = order[idx + 1];
      const updated = { ...prev, status: nextStatus };
      if (nextStatus === "completed") {
        setTripHistory((hist) => [updated, ...hist]);
      }
      return updated;
    });
  };

  const resetTrip = () => {
    setActiveTrip(null);
  };

  const signIn = (
    identifier: string,
    password: string,
    chosenRole?: UserRole
  ): string | null => {
    const cleanId = identifier.trim().toLowerCase();
    const matched = DEMO_ACCOUNTS.find(
      (acc) =>
        acc.identifier.toLowerCase() === cleanId || acc.phone === cleanId
    );
    if (matched) {
      if (matched.password !== password) {
        return "Incorrect password/PIN for this account.";
      }
      if (matched.role !== "admin" && chosenRole && matched.role !== chosenRole) {
        return `This account is registered as "${matched.role.toUpperCase()}". Please select ${matched.role.toUpperCase()} above.`;
      }
      setCurrentUser({
        id: matched.id,
        identifier: matched.identifier,
        name: matched.name,
        role: matched.role,
        driverId: matched.driverId,
      });
      setRole(matched.role);
      if (matched.role === "driver" && matched.driverId) {
        setCurrentDriverId(matched.driverId);
      }
      return null;
    }
    if (cleanId.length >= 4 && password.length >= 4) {
      const display = cleanId.includes("@") ? cleanId.split("@")[0] : cleanId;
      const resolvedRole: UserRole = chosenRole || "passenger";
      setCurrentUser({
        id: `usr-${Date.now()}`,
        identifier: cleanId,
        name:
          resolvedRole === "driver"
            ? `Driver (${display})`
            : resolvedRole === "admin"
            ? `Admin (${display})`
            : `Passenger (${display})`,
        role: resolvedRole,
        driverId: resolvedRole === "driver" ? drivers[0]?.id : undefined,
      });
      setRole(resolvedRole);
      return null;
    }
    return "Please enter a valid email/mobile and password (min 4 chars).";
  };

  const signOut = () => {
    setCurrentUser(null);
  };

  return (
    <TodaContext.Provider
      value={{
        currentUser,
        signIn,
        signOut,
        role,
        setRole,
        pickup,
        dropoff,
        setPickup,
        setDropoff,
        pinTarget,
        setPinTarget,
        landmarkNote,
        setLandmarkNote,
        rideType,
        setRideType,
        hasCargo,
        setHasCargo,
        routeCoords,
        distanceKm,
        durationMin,
        isRouting,
        estimatedFare,
        fareRules,
        updateFareRules,
        drivers,
        currentDriverId,
        setCurrentDriverId,
        toggleDriverOnline,
        toggleDriverVerified,
        demoMode,
        setDemoMode,
        activeTrip,
        tripHistory,
        bookTricycle,
        acceptTrip,
        declineTrip,
        advanceTripStatus,
        resetTrip,
      }}
    >
      {children}
    </TodaContext.Provider>
  );
}

export function useToda() {
  const ctx = useContext(TodaContext);
  if (!ctx) throw new Error("useToda must be used within TodaProvider");
  return ctx;
}

export type UserRole = "passenger" | "driver" | "admin";

export interface AuthUser {
  id: string;
  identifier: string;
  name: string;
  role: UserRole;
  driverId?: string;
}

export type RideType = "shared" | "solo";

export type TripStatus =
  | "idle"
  | "searching"
  | "assigned"
  | "arrived"
  | "ongoing"
  | "completed";

export interface LatLng {
  lat: number;
  lng: number;
  label?: string;
}

export interface Landmark {
  id: string;
  name: string;
  todaZone: string;
  lat: number;
  lng: number;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  todaName: string;
  bodyNumber: string;
  plateNumber: string;
  isVerified: boolean;
  isOnline: boolean;
  rating: number;
  lat: number;
  lng: number;
}

export interface FareRules {
  baseFare: number;
  baseKm: number;
  perKmRate: number;
  soloMultiplier: number;
  cargoFee: number;
}

export interface Trip {
  id: string;
  passengerName: string;
  pickup: LatLng;
  dropoff: LatLng;
  landmarkNote: string;
  rideType: RideType;
  hasCargo: boolean;
  distanceKm: number;
  fare: number;
  status: TripStatus;
  driverId: string | null;
  paymentMethod: "cash";
  createdAt: string;
}

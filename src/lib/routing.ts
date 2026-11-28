import { FareRules, LatLng } from "./types";

export interface RouteResult {
  coordinates: [number, number][]; // [lat, lng] pairs for Leaflet
  distanceKm: number;
  durationMin: number;
  isFallback: boolean;
}

/**
 * Haversine distance in kilometers between two coordinates.
 */
export function haversineKm(a: LatLng, b: LatLng): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h =
    sinDLat * sinDLat +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      sinDLng *
      sinDLng;
  return 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

/**
 * Fetches driving route polyline and distance from the public OSRM API.
 * Falls back to straight-line Haversine if offline or rate-limited.
 */
export async function fetchOSRMRoute(
  pickup: LatLng,
  dropoff: LatLng
): Promise<RouteResult> {
  const url = `https://router.project-osrm.org/route/v1/driving/${pickup.lng},${pickup.lat};${dropoff.lng},${dropoff.lat}?overview=full&geometries=geojson`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`OSRM HTTP ${res.status}`);
    const data = await res.json();
    const route = data?.routes?.[0];
    if (!route?.geometry?.coordinates?.length) {
      throw new Error("No route geometry returned");
    }

    const coordinates: [number, number][] = route.geometry.coordinates.map(
      ([lng, lat]: [number, number]) => [lat, lng]
    );
    const distanceKm = Math.max(0.2, Number((route.distance / 1000).toFixed(2)));
    const durationMin = Math.max(1, Math.round(route.duration / 60));

    return { coordinates, distanceKm, durationMin, isFallback: false };
  } catch {
    const straightKm = Math.max(0.2, Number((haversineKm(pickup, dropoff) * 1.25).toFixed(2)));
    return {
      coordinates: [
        [pickup.lat, pickup.lng],
        [dropoff.lat, dropoff.lng],
      ],
      distanceKm: straightKm,
      durationMin: Math.max(2, Math.round((straightKm / 20) * 60)),
      isFallback: true,
    };
  }
}

/**
 * Computes tricycle fare from the current fare_rules matrix.
 */
export function calculateFare(
  distanceKm: number,
  rideType: "shared" | "solo",
  hasCargo: boolean,
  rules: FareRules
): number {
  const extraKm = Math.max(0, distanceKm - rules.baseKm);
  const rawBase = rules.baseFare + extraKm * rules.perKmRate;
  const rideAdjusted =
    rideType === "solo" ? rawBase * rules.soloMultiplier : rawBase;
  const total = rideAdjusted + (hasCargo ? rules.cargoFee : 0);
  return Math.round(total);
}

import { AuthUser, Driver, FareRules, Landmark } from "./types";

export interface DemoAccount extends AuthUser {
  phone: string;
  password: string;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: "usr-pass-1",
    identifier: "passenger@grabtoda.ph",
    phone: "09170000001",
    password: "1234",
    role: "passenger",
    name: "Maria Santos",
  },
  {
    id: "usr-drv-1",
    identifier: "junrey@toda.ph",
    phone: "09171010042",
    password: "1234",
    role: "driver",
    driverId: "drv-1",
    name: "Kuya Junrey Mendoza",
  },
  {
    id: "usr-drv-2",
    identifier: "arnel@toda.ph",
    phone: "09171020108",
    password: "1234",
    role: "driver",
    driverId: "drv-2",
    name: "Kuya Arnel Bautista",
  },
  {
    id: "usr-drv-3",
    identifier: "danilo@toda.ph",
    phone: "09171030019",
    password: "1234",
    role: "driver",
    driverId: "drv-3",
    name: "Kuya Danilo Reyes",
  },
  {
    id: "usr-drv-4",
    identifier: "ruel@toda.ph",
    phone: "09171040077",
    password: "1234",
    role: "driver",
    driverId: "drv-4",
    name: "Kuya Ruel Villanueva",
  },
  {
    id: "usr-admin-1",
    identifier: "admin@grabtoda.ph",
    phone: "09179999999",
    password: "admin123",
    role: "admin",
    name: "TODA Dispatch Admin",
  },
];

// Centered around CBSUA Pili (covering Naga-Pili Boundary <-> Centro Pili)
export const DEFAULT_CENTER = {
  lat: 13.5817,
  lng: 123.2618,
};

export const SERVICE_RADIUS_KM = 3.8;

export const LOCAL_LANDMARKS: Landmark[] = [
  {
    id: "lm-1",
    name: "CBSUA Main Gate (San Jose, Pili)",
    todaZone: "CBSUA-TODA",
    lat: 13.5817,
    lng: 123.2618,
  },
  {
    id: "lm-2",
    name: "Centro Pili Public Market / Terminal",
    todaZone: "CENTRO-PILI-TODA",
    lat: 13.5542,
    lng: 123.2753,
  },
  {
    id: "lm-3",
    name: "CBSUA College of Agriculture / Dorms",
    todaZone: "CBSUA-TODA",
    lat: 13.5838,
    lng: 123.2645,
  },
  {
    id: "lm-4",
    name: "Pili Municipal Hall / St. Raphael Parish",
    todaZone: "CENTRO-PILI-TODA",
    lat: 13.5568,
    lng: 123.2738,
  },
  {
    id: "lm-5",
    name: "CamSur Provincial Capitol (Cadlan)",
    todaZone: "CADLAN-TODA",
    lat: 13.5945,
    lng: 123.2572,
  },
  {
    id: "lm-6",
    name: "Naga Airport Junction (San Jose)",
    todaZone: "CADLAN-TODA",
    lat: 13.5775,
    lng: 123.2662,
  },
  {
    id: "lm-7",
    name: "Naga–Pili Boundary (Maharlika Hwy)",
    todaZone: "BOUNDARY-TODA",
    lat: 13.6045,
    lng: 123.251,
  },
  {
    id: "lm-8",
    name: "Palestina Junction / Maharlika Hwy",
    todaZone: "PALESTINA-TODA",
    lat: 13.5695,
    lng: 123.2685,
  },
];

export const INITIAL_FARE_RULES: FareRules = {
  baseFare: 15,
  baseKm: 2,
  perKmRate: 5,
  soloMultiplier: 1.5,
  cargoFee: 10,
};

export const INITIAL_DRIVERS: Driver[] = [
  {
    id: "drv-1",
    name: "Kuya Junrey Mendoza",
    phone: "0917-412-8831",
    todaName: "CBSUA-TODA",
    bodyNumber: "042",
    plateNumber: "NB-4821",
    isVerified: true,
    isOnline: true,
    rating: 4.9,
    lat: 13.5812,
    lng: 123.2624,
  },
  {
    id: "drv-2",
    name: "Kuya Arnel Bautista",
    phone: "0918-734-1209",
    todaName: "CENTRO-PILI-TODA",
    bodyNumber: "108",
    plateNumber: "NC-9104",
    isVerified: true,
    isOnline: true,
    rating: 4.8,
    lat: 13.5562,
    lng: 123.2741,
  },
  {
    id: "drv-3",
    name: "Kuya Danilo Reyes",
    phone: "0920-559-3412",
    todaName: "CADLAN-TODA",
    bodyNumber: "019",
    plateNumber: "NA-3370",
    isVerified: false,
    isOnline: false,
    rating: 4.7,
    lat: 13.5938,
    lng: 123.2578,
  },
  {
    id: "drv-4",
    name: "Kuya Ruel Villanueva",
    phone: "0919-882-6504",
    todaName: "CBSUA-TODA",
    bodyNumber: "077",
    plateNumber: "ND-7745",
    isVerified: true,
    isOnline: true,
    rating: 4.9,
    lat: 13.5841,
    lng: 123.2636,
  },
];

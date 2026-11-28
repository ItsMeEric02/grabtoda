"use client";

import React, { useEffect } from "react";
import {
  Circle,
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useToda } from "@/context/TodaContext";
import { DEFAULT_CENTER, SERVICE_RADIUS_KM } from "@/lib/mockData";

function createPinIcon(color: string, label: string) {
  return L.divIcon({
    className: "custom-toda-pin",
    html: `<div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
      <div style="background:${color};color:#fff;font-size:10px;font-weight:700;padding:2px 6px;border-radius:999px;box-shadow:0 2px 6px rgba(0,0,0,0.3);white-space:nowrap;">${label}</div>
      <div style="width:12px;height:12px;background:${color};border:2px solid #fff;border-radius:999px;margin-top:2px;box-shadow:0 2px 4px rgba(0,0,0,0.3);"></div>
    </div>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

const pickupIcon = createPinIcon("#059669", "PICKUP");
const dropoffIcon = createPinIcon("#dc2626", "DROP-OFF");
const driverOnlineIcon = createPinIcon("#0284c7", "TODA");

function MapClickHandler() {
  const { pinTarget, setPickup, setDropoff, activeTrip } = useToda();

  useMapEvents({
    click(e) {
      if (activeTrip && activeTrip.status !== "idle") return;
      const point = {
        lat: Number(e.latlng.lat.toFixed(5)),
        lng: Number(e.latlng.lng.toFixed(5)),
        label: `Pinned (${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)})`,
      };
      if (pinTarget === "pickup") {
        setPickup(point);
      } else {
        setDropoff(point);
      }
    },
  });

  return null;
}

function FitRouteBounds() {
  const map = useMap();
  const { pickup, dropoff } = useToda();

  useEffect(() => {
    const bounds = L.latLngBounds(
      [pickup.lat, pickup.lng],
      [dropoff.lat, dropoff.lng]
    );
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 16 });
  }, [map, pickup, dropoff]);

  return null;
}

export default function TodaMap() {
  const { pickup, dropoff, routeCoords, drivers, activeTrip } = useToda();

  const visibleDrivers = drivers.filter((d) => d.isOnline && d.isVerified);

  return (
    <MapContainer
      center={[DEFAULT_CENTER.lat, DEFAULT_CENTER.lng]}
      zoom={14}
      className="w-full h-full rounded-2xl"
      zoomControl={false}
    >
      <TileLayer
        attribution="Tiles &copy; Esri"
        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
        maxZoom={19}
      />
      <MapClickHandler />
      <FitRouteBounds />

      <Circle
        center={[DEFAULT_CENTER.lat, DEFAULT_CENTER.lng]}
        radius={SERVICE_RADIUS_KM * 1000}
        pathOptions={{
          color: "#059669",
          weight: 2,
          dashArray: "6 6",
          fillColor: "#10b981",
          fillOpacity: 0.06,
        }}
      >
        <Popup>
          <div className="text-xs font-semibold">
            CBSUA–Pili TODA Zone (Naga–Pili Boundary ↔ Centro Pili)
          </div>
        </Popup>
      </Circle>

      <Marker position={[pickup.lat, pickup.lng]} icon={pickupIcon}>
        <Popup>
          <div className="text-xs font-semibold">Pickup: {pickup.label}</div>
        </Popup>
      </Marker>

      <Marker position={[dropoff.lat, dropoff.lng]} icon={dropoffIcon}>
        <Popup>
          <div className="text-xs font-semibold">Drop-off: {dropoff.label}</div>
        </Popup>
      </Marker>

      {routeCoords.length > 1 && (
        <Polyline
          positions={routeCoords}
          pathOptions={{ color: "#059669", weight: 5, opacity: 0.85 }}
        />
      )}

      {visibleDrivers.map((drv) => {
        const isAssigned = activeTrip?.driverId === drv.id;
        return (
          <Marker
            key={drv.id}
            position={[drv.lat, drv.lng]}
            icon={
              isAssigned
                ? createPinIcon("#7c3aed", `#${drv.bodyNumber}`)
                : driverOnlineIcon
            }
          >
            <Popup>
              <div className="text-xs">
                <p className="font-bold">
                  {drv.todaName} #{drv.bodyNumber}
                </p>
                <p>{drv.name}</p>
                <p className="text-slate-500">Plate: {drv.plateNumber}</p>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}

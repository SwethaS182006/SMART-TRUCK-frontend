import React, { useState, useEffect } from "react";
import "../../styles/truckdashboard.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useParams, useNavigate } from "react-router-dom";

// Dummy Truck Icon
const truckIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/1995/1995574.png",
  iconSize: [38, 38],
});

function TruckDashboard() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Dummy trucks data
  const dummyTrucks = [
    {
      id: "1",
      truckId: "TRK-001",
      status: "active",
      currentSpeed: 54,
      currentLocation: { latitude: 13.0827, longitude: 80.2707 },
      sensors: { s1: 1120, s2: 1180, total: 2300 }
    },
  ];

  const truck = dummyTrucks.find((t) => t.id === id);

  if (!truck) {
    return <div className="truck-screen"><p>Truck not found</p></div>;
  }

  const { latitude, longitude } = truck.currentLocation;
  const center = [latitude, longitude];

  return (
    <div className="truck-screen">

      {/* HEADER */}
      <div className="header-row">
        <button className="back-btn" onClick={() => navigate("/trucks")}>◀ Back</button>

        <h1 className="main-title">
          Fleet Safety Dashboard – Truck Load & Location Monitoring System
        </h1>

        <button className="dashboard-btn">Dashboard</button>
      </div>

      <div className="content-row">

        {/* LEFT: MAP SECTION */}
        <div className="gps-card">

          <div className="gps-header">
            <h2>GPS Location</h2>
            <span className={`badge ${truck.status}`}>{truck.status}</span>
          </div>

          <div className="map-box">
            <MapContainer center={center} zoom={6} className="map-container">
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={center} icon={truckIcon}>
                <Popup>{truck.truckId}</Popup>
              </Marker>
            </MapContainer>
          </div>

          <div className="gps-details-row">
            <div>
              <label>Latitude</label>
              <p>{latitude.toFixed(6)}</p>
            </div>
            <div>
              <label>Longitude</label>
              <p>{longitude.toFixed(6)}</p>
            </div>
            <div>
              <label>Speed</label>
              <p>{truck.currentSpeed} km/h</p>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">

          <div className="panel-card">
            <h3>Load Sensors</h3>
            <p><strong>Sensor 1:</strong> {truck.sensors.s1} kg</p>
            <p><strong>Sensor 2:</strong> {truck.sensors.s2} kg</p>
            <p><strong>Total Load:</strong> {truck.sensors.total} kg</p>
          </div>

          <div className="panel-card">
            <h3>Alerts & Status</h3>

            {truck.status === "active" && (
              <p className="safe-text">Safe – Normal Load</p>
            )}

            {truck.status === "maintenance" && (
              <p className="warning-text">Maintenance Required</p>
            )}

            {truck.status === "fault" && (
              <p className="danger-text">⚠ Overload / Imbalance</p>
            )}

            <div className="legend">
              <span className="dot green"></span> Safe  
              <span className="dot yellow"></span> Maintenance  
              <span className="dot red"></span> Fault  
            </div>
          </div>

          <div className="panel-card">
            <h3>Vehicle</h3>
            <p className="vehicle-id">{truck.truckId}</p>
          </div>

        </div>

      </div>

      <p className="footer">© Fleet Safety — Live Demo UI</p>
    </div>
  );
}

export default TruckDashboard;

import React from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet marker icon for React
const customIcon = new L.Icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [0, -41],
  shadowSize: [41, 41],
});

function LiveMap() {
  const trucks = [
    { id: 1, name: "Truck 101", position: [12.9716, 77.5946] },
    { id: 2, name: "Truck 202", position: [13.0827, 80.2707] },
    { id: 3, name: "Truck 303", position: [17.385, 78.4867] },
  ];

  return (
    <div className="dashboard-container">
      <Sidebar />

      <div className="dashboard-main">
        <Header title="Live Map" />

        <div style={{ height: "calc(100vh - 80px)" }} className="p-4">
          <MapContainer
            center={[15.5, 78.9]}
            zoom={6}
            scrollWheelZoom={true}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
            />

            {trucks.map((truck) => (
              <Marker key={truck.id} position={truck.position} icon={customIcon}>
                <Popup>
                  <strong>{truck.name}</strong>
                  <br />Live Location Active
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}

export default LiveMap;
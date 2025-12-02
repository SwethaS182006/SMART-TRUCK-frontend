import React, { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../styles/map.css";

function TruckMap() {
    useEffect(() => {
        // Initialize map
        const map = L.map("fleetMap").setView([20.5937, 78.9629], 5); // Center: India

        // Neon Tile Layer
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 19,
        }).addTo(map);

        // Custom neon marker icon
        const neonIcon = L.divIcon({
            className: "neon-marker",
            html: `<div class="truck-dot"></div>`,
            iconSize: [20, 20],
            iconAnchor: [10, 10],
        });

        // Example truck coordinates
        const trucks = [
            { id: 1, lat: 28.6139, lon: 77.2090, city: "Delhi" },
            { id: 2, lat: 19.0760, lon: 72.8777, city: "Mumbai" },
            { id: 3, lat: 13.0827, lon: 80.2707, city: "Chennai" },
        ];

        trucks.forEach((t) => {
            L.marker([t.lat, t.lon], { icon: neonIcon })
                .addTo(map)
                .bindPopup(`<b>Truck ${t.id}</b><br>Location: ${t.city}`);
        });

        return () => {
            map.remove();
        };
    }, []);

    return (
        <div className="map-wrapper">
            <div className="map-header">Live Truck Positions</div>

            <div id="fleetMap" className="map-container">
                <div className="map-placeholder">Loading map...</div>
            </div>
        </div>
    );
}

export default TruckMap;

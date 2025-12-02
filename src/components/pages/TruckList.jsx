import React, { useState, useEffect } from "react";
import "../../styles/trucklist.css";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Sidebar";

const TrucksList = () => {
  const navigate = useNavigate();
  const [trucks, setTrucks] = useState([]);

  useEffect(() => {
    // Dummy trucks (UI preview only)
    const dummyTrucks = [
      {
        id: "1",
        truckId: "TRK-001",
        model: "Tata Prima 4028",
        status: "green",
        lastUpdate: "last updated:10:22 AM",
      },
    ];

    setTrucks(dummyTrucks);
  }, []);

  const openDashboard = (truckId) => {
    navigate(`/truck/${truckId}`);
  };

  return (
    <div className="layout-container">
      <Sidebar />

      <div className="truck-page-container">
        <h1 className="truck-title">
          Fleet Safety Dashboard – Truck Load & Location Monitoring System
        </h1>

        <div className="company-banner">
          <h2>Tech Wizards</h2>
          <p>All trucks under this company. Click a truck to open its dashboard.</p>
        </div>

        <div className="trucks-grid">
          {trucks.map((t) => (
            <div key={t.id} className="truck-card">
              <div className="truck-info-row">
                <h3 className="truck-id">{t.truckId}</h3>
                <span className={`status-dot ${t.status}`}></span>
              </div>

              <p className="truck-model">{t.model}</p>
              <p className="truck-time">{t.lastUpdate}</p>

              <button
                className="open-dashboard-btn"
                onClick={() => openDashboard(t.id)}
              >
                Open Dashboard
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default TrucksList;

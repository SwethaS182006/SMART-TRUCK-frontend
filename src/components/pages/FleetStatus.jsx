import React from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import "../../styles/fleetstatus.css";

function FleetStatus() {
    const fleetData = [
        { id: "TRK-101", status: "Running", speed: "62 km/h", location: "NH44", load: "18 Ton" },
        { id: "TRK-102", status: "Idle", speed: "0 km/h", location: "Warehouse 3", load: "12 Ton" },
        { id: "TRK-103", status: "Stopped", speed: "0 km/h", location: "Toll Gate", load: "20 Ton" },
        { id: "TRK-104", status: "Running", speed: "55 km/h", location: "Chennai Highway", load: "22 Ton" },
    ];

    return (
        <div className="dashboard-container">
            <Sidebar />
            <div className="dashboard-main">
                <Header title="Fleet Status" />

                <div className="fleet-table-container">
                    <table className="fleet-table">
                        <thead>
                            <tr>
                                <th>Truck ID</th>
                                <th>Status</th>
                                <th>Speed</th>
                                <th>Location</th>
                                <th>Load</th>
                            </tr>
                        </thead>

                        <tbody>
                            {fleetData.map((truck, index) => (
                                <tr key={index}>
                                    <td>{truck.id}</td>
                                    <td className={`status ${truck.status.toLowerCase()}`}>
                                        {truck.status}
                                    </td>
                                    <td>{truck.speed}</td>
                                    <td>{truck.location}</td>
                                    <td>{truck.load}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default FleetStatus;
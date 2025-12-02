import React from "react";
import Sidebar from "../Sidebar";
import Header from "../Header";
import StatsCards from "../StatsCards";
import FleetChart from "../FleetChart";
import RiskRoutes from "../RiskRoutes";

import "../../styles/dashboard.css";

function Dashboard() {
    return (
        <div className="dashboard-container">
            
            {/* Sidebar */}
            <Sidebar />

            {/* Main content */}
            <div className="dashboard-main">
                
                {/* Header */}
                <Header />

                {/* Stats Cards */}
                <div className="dashboard-section">
                    <StatsCards />
                </div>

                {/* Chart + Map */}
                <div className="dashboard-grid">
                    
                    <div className="dashboard-card">
                        <FleetChart />
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Dashboard;

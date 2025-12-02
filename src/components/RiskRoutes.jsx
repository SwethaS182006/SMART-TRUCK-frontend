import React from "react";
import "../styles/riskroutes.css";

function RiskRoutes() {
    const routes = [
        { route: "Mumbai → Pune", risk: "High", color: "red" },
        { route: "Delhi → Jaipur", risk: "Medium", color: "orange" },
        { route: "Chennai → Bangalore", risk: "Low", color: "lime" },
        { route: "Hyderabad → Vizag", risk: "High", color: "red" },
        { route: "Kolkata → Siliguri", risk: "Medium", color: "orange" },
    ];

    return (
        <div className="risk-wrapper">
            <h2 className="risk-title">Risk Level Routes</h2>

            <div className="risk-list">
                {routes.map((item, index) => (
                    <div key={index} className="risk-card">
                        <div className="route-name">{item.route}</div>

                        <div
                            className="risk-badge"
                            style={{
                                borderColor: item.color,
                                color: item.color,
                                boxShadow: `0 0 12px ${item.color}`,
                            }}
                        >
                            {item.risk}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default RiskRoutes;

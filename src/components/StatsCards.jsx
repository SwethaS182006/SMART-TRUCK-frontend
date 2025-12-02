import React from "react";
import "../styles/statscards.css";

function StatsCards() {
    const stats = [
        {
            title: "Active Trucks",
            value: "4",
            glow: "cyan",
        },
        {
            title: "Deliveries Today",
            value: "2",
            glow: "lime",
        },
        {
            title: "Idle Trucks",
            value: "1",
            glow: "orange",
        },
        {
            title: "Maintenance",
            value: "1",
            glow: "red",
        },
    ];

    return (
        <div className="stats-container">
            {stats.map((item, index) => (
                <div
                    key={index}
                    className="stats-card"
                    style={{
                        boxShadow: `0 0 20px ${item.glow}`,
                        border: `1px solid ${item.glow}`,
                    }}
                >
                    <h3 className="stats-title">{item.title}</h3>
                    <h1 className="stats-value">{item.value}</h1>
                </div>
            ))}
        </div>
    );
}

export default StatsCards;

import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import "../styles/fleetchart.css";

function FleetChart() {
    const chartRef = useRef(null);

    useEffect(() => {
        const chartInstance = new Chart(chartRef.current, {
            type: "line",
            data: {
                labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
                datasets: [
                    {
                        label: "Active Trucks",
                        data: [110, 120, 125, 130, 128, 135, 140],
                        borderWidth: 3,
                        tension: 0.4,
                        borderColor: "cyan",
                        pointBackgroundColor: "white",
                        pointBorderColor: "cyan",
                        pointRadius: 5,
                        fill: false,
                    },
                ],
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        labels: {
                            color: "white",
                        },
                    },
                },
                scales: {
                    x: {
                        ticks: { color: "white" },
                        grid: { color: "rgba(255,255,255,0.1)" },
                    },
                    y: {
                        ticks: { color: "white" },
                        grid: { color: "rgba(255,255,255,0.1)" },
                    },
                },
            },
        });

        return () => {
            chartInstance.destroy();
        };
    }, []);

    return (
        <div className="chart-container">
            <canvas ref={chartRef}></canvas>
        </div>
    );
}

export default FleetChart;

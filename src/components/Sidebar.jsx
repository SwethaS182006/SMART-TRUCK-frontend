import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/sidebar.css";
import Logo from "../assets/images/Picture1.png";

function Sidebar() {
    const navigate = useNavigate();

    const menuItems = [
        { name: "Dashboard", icon: "📊", path: "/dashboard" },
        { name: "Live Map", icon: "🛰️", path: "/livemap" },
        { name: "Truck List", icon: "🚛", path: "/trucks" },
        { name: "Fleet Status", icon: "🚚", path: "/fleetstatus" },
        { name: "Drivers", icon: "👨‍✈️", path: "/drivers" },
        { name: "Maintenance", icon: "📈", path: "/maintenance" },
    ];
    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };
    return (
        <div className="sidebar-container">
            <div className="sidebar-logo">
                <span className="logo-icon"><img src={Logo} alt="" /></span>
                <h2>Tech Wizards</h2>
            </div>

            <div className="sidebar-menu">
                {menuItems.map((item, index) => (
                    <div
                        key={index}
                        className="sidebar-item"
                        onClick={() => navigate(item.path)}
                    >
                        <span className="sidebar-icon">{item.icon}</span>
                        <span className="sidebar-text">{item.name}</span>
                    </div>
                ))}
            </div>

            <div className="sidebar-footer">
                <button className="logout-btn" onClick={logout}>
                    Logout
                </button>
            </div>
        </div>
    );
}

export default Sidebar;
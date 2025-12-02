import React from "react";
import "../styles/header.css";

function Header() {
    return (
        <div className="header-container">
            <h1 className="header-title">Dashboard Overview</h1>

            <div className="header-actions">
                <input 
                    type="text" 
                    placeholder="Search trucks, routes..." 
                    className="search-input"
                />

                <div className="profile-box">
                    <img 
                        src="https://i.pravatar.cc/40" 
                        alt="profile" 
                        className="profile-img"
                    />
                </div>
            </div>
        </div>
    );
}

export default Header;

import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import truckImage from "../../assets/images/Home_page_truck.png";
import "../../styles/homepage.css";
import { Shield, AlertTriangle, Activity } from "lucide-react";

function HomePage() {
  const navigate = useNavigate();
  const featuresRef = useRef(null);

  // Smooth scroll for Learn More
  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="homepage">
      
      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <img src={truckImage} alt="logo" className="nav-icon" />
            <h1>Smart Truck Safety</h1>
          </div>

          <nav className="nav-links">
            <a href="/">Home</a>
            <a href="/login">Login</a>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main-content">
        
        {/* HERO SECTION */}
        <section className="hero">
          <div className="hero-text">
            <h2>Making Indian Roads Safer</h2>
            <p>A smart safety system that prevents overloading and rollovers.</p>

            <div className="hero-buttons">
              <button 
                className="btn-primary"
                onClick={() => navigate("/login")}
              >
                Get Started
              </button>

              <button 
                className="btn-secondary"
                onClick={scrollToFeatures}
              >
                Learn More
              </button>
            </div>
          </div>

          <div className="image-card">
            <img src={truckImage} alt="Truck" />
            <Shield className="shield-icon" />
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="features" ref={featuresRef}>
          <h3>Key Features</h3>

          <div className="feature-grid">
            
            <div className="feature-card">
              <div className="feature-icon">
                <Shield className="icon" />
              </div>
              <h4>Overload Prevention</h4>
              <p>
                Real-time weight monitoring alerts drivers before dangerous overloads occur.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <AlertTriangle className="icon" />
              </div>
              <h4>Rollover Detection</h4>
              <p>
                Advanced sensors detect tilt & instability before rollover accidents happen.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Activity className="icon" />
              </div>
              <h4>Live Monitoring</h4>
              <p>
                Track fleet in real-time with analytics and instant safety alerts.
              </p>
            </div>

          </div>
        </section>

        {/* CTA SECTION */}
        {/* <section className="cta-section">
          <div className="cta-box">
            <h3>Ready to Make Roads Safer?</h3>
            <p>Join thousands of fleet operators who trust our smart safety system.</p>
            <button className="cta-btn">Contact Us Today</button>
          </div>
        </section> */}
      </main>
    </div>
  );
}

export default HomePage;

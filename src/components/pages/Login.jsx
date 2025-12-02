import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../../styles/login.css";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        if (!email || !password) {
            setError("Please enter both email and password.");
            return;
        }

        try {
            const response = await axios.post(
                `${process.env.REACT_APP_API_BASE_URL}/api/auth/login`,
                { email, password }
            );

            // Save token for authentication
            localStorage.setItem("token", response.data.token);

            // Redirect to dashboard
            navigate("/dashboard");

        } catch (err) {
            console.log("LOGIN ERROR:", err.response?.data);

            setError(
                err.response?.data?.message ||
                "Login failed. Please check your credentials."
            );
        }
    };

    return (
        <div className="login-container">
            <div className="login-card glass-effect">
                <h2 className="login-title">Premium Fleet Login</h2>

                {error && <p className="login-error">{error}</p>}

                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Email"
                        className="login-input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="login-input"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button className="neon-btn" type="submit">
                        Login
                    </button>


                </form>
            </div>
        </div>
    );
}

export default Login;

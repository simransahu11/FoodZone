import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Signup.css';

export default function Signup() {
    const [credentials, setCredentials] = useState({ name: "", email: "", password: "", geolocation: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const response = await fetch("http://localhost:5000/api/Createuser", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: credentials.name,
                    email: credentials.email,
                    password: credentials.password,
                    location: credentials.geolocation
                })
            });

            const json = await response.json();
            console.log(json);
            if (json.success) {
                alert("Account created successfully!");
                window.location.href = "/login";
            }
            if (!json.success) {
                alert("Enter valid credentials");
            }
        } catch (error) {
            console.error("Fetch error:", error);
            alert("Could not connect to the server. Please check if backend is running.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    }

    return (
        <div className="signup-container-new">
            <div className="signup-wrapper-new">
                <div className="signup-illustration-new">
                    <div className="illustration-img-new"></div>
                    <h2 className="illustration-title-new">Welcome to FoodZone!</h2>
                    <p className="illustration-text-new">Join thousands of food enthusiasts in our community</p>
                </div>
                
                <div className="signup-form-container-new">
                    <div className="form-header-new">
                        <h1>Get Started</h1>
                        <p>Create your account in just a few steps</p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="signup-form-new">
                        <div className="form-field-new">
                            <div className="input-container-new">
                                <i className="icon-new fas fa-user"></i>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Full Name"
                                    value={credentials.name}
                                    onChange={onChange}
                                    required
                                    className="input-new"
                                />
                            </div>
                        </div>

                        <div className="form-field-new">
                            <div className="input-container-new">
                                <i className="icon-new fas fa-envelope"></i>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email Address"
                                    value={credentials.email}
                                    onChange={onChange}
                                    required
                                    className="input-new"
                                />
                            </div>
                        </div>

                        <div className="form-field-new">
                            <div className="input-container-new">
                                <i className="icon-new fas fa-lock"></i>
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    value={credentials.password}
                                    onChange={onChange}
                                    required
                                    className="input-new"
                                />
                            </div>
                        </div>

                        <div className="form-field-new">
                            <div className="input-container-new">
                                <i className="icon-new fas fa-map-marker-alt"></i>
                                <input
                                    type="text"
                                    name="geolocation"
                                    placeholder="Your Address"
                                    value={credentials.geolocation}
                                    onChange={onChange}
                                    required
                                    className="input-new"
                                />
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            className="submit-btn-new" 
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="spinner-new"></span>
                                    Creating Account...
                                </>
                            ) : (
                                "Sign Up Now"
                            )}
                        </button>

                        <div className="login-redirect-new">
                            <p>Already have an account? <Link to="/login" className="login-link-new">Sign In</Link></p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
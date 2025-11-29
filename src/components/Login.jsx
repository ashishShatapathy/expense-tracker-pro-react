import React, { useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Login = ({ onLogin }) => {
  const [fullName, setFullName] = useState("");
  const [number, setNumber] = useState("");
  const [error, setError] = useState("");
  const [userExists, setUserExists] = useState(false);
  const { theme } = useContext(ThemeContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !number.trim()) {
      setError("Please enter both full name and number");
      return;
    }

    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const userExists = existingUsers.find(user => user.number === number);

    if (userExists) {
      // Login existing user - use stored name if it exists, otherwise use entered name
      const storedName = userExists.fullName || fullName.trim();
      onLogin(storedName, number.trim());
    } else {
      // Create new user
      const newUser = { fullName: fullName.trim(), number: number.trim() };
      existingUsers.push(newUser);
      localStorage.setItem("users", JSON.stringify(existingUsers));
      onLogin(fullName.trim(), number.trim());
    }
  };

  return (
    <div className={`login ${theme === "dark" ? "dark" : "light"}`}>
      <div className="login-container">
        <h2>Welcome to Expense Tracker Pro</h2>
        <p>{userExists ? "Welcome back! Your previous data will be loaded." : "Please enter your details to continue"}</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (error) setError("");
              }}
              placeholder="Enter your full name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="number">Phone Number</label>
            <input
              type="tel"
              id="number"
              value={number}
              onChange={(e) => {
                setNumber(e.target.value);
                if (error) setError("");
              }}
              placeholder="Enter your phone number"
              required
            />
          </div>
          {error && <span className="error-message">{error}</span>}
          <button type="submit" className="submit-btn">
            Continue
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;

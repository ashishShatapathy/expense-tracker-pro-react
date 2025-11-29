import React, { useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const NameModal = ({ onSave }) => {
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const { theme } = useContext(ThemeContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError("Full name is required");
      return;
    }
    localStorage.setItem("userFullName", fullName.trim());
    onSave(fullName.trim());
  };

  return (
    <div className="modal-overlay">
      <div className={`modal-content ${theme === "dark" ? "dark" : "light"}`}>
        <h3>Welcome to Expense Tracker Pro!</h3>
        <p>Please enter your full name to continue</p>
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
              className={error ? "error" : ""}
              placeholder="Enter your full name"
            />
            {error && <span className="error-message">{error}</span>}
          </div>
          <button type="submit" className="submit-btn">Continue</button>
        </form>
      </div>
    </div>
  );
};

export default NameModal;

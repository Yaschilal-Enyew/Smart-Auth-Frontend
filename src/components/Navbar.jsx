import React, { useContext } from "react";
import "../styles/navbar.css";
import { useNavigate } from "react-router-dom";
import { AppContent } from "../context/AppContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { userData } = useContext(AppContent);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="logo">SmartAuth</div>
      </div>

      <div className="navbar-right">
        {userData ? (
          <div className="profile">
            {userData.name[0].toUpperCase()}
          </div>
        ) : (
          <button className="login-button" onClick={() => navigate("/login")}>
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

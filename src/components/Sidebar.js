// src/components/Sidebar.js
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  const handleLinkClick = () => {
    setIsOpen(false); // collapse after click
  };

  return (
    <nav
      id="sidebarMenu"
      className={`sidebar collapse ${isOpen ? "show" : ""}`}
    >
      <ul className="nav flex-column">
        <li className="nav-item">
          <Link className="nav-link" to="/" onClick={handleLinkClick}>
            Overview
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/transactions" onClick={handleLinkClick}>
            Transactions
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/profile" onClick={handleLinkClick}>
            Profile
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/settings" onClick={handleLinkClick}>
            Settings
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/help" onClick={handleLinkClick}>
            Help
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Sidebar;

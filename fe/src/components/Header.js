import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <div className="header">
      <div className="header__top">
        <div className="header__logo">
          <div className="header__logo-icon">📅</div>
          <div className="header__logo-text">Holiday Planner</div>
        </div>
        <div className="header__user-section">
          <div className="header__notification">🔔</div>
          <div className="header__avatar"></div>
        </div>
      </div>
    </div>
  );
};

export default Header;

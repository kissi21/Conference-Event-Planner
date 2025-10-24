import React from 'react';
import './Header.css';

interface HeaderProps {
  onShowDetails: () => void;
  onNavChange: (mode: 'venue' | 'addons' | 'meals') => void;
  viewMode: 'venue' | 'addons' | 'meals'; 
}

const Header: React.FC<HeaderProps> = ({ onShowDetails, onNavChange, viewMode }) => {
  return (
    <header className="header">
      <div className="nav-left">
        <span className="header-title">Conference Event Planner</span>
      </div>

      <div className="nav-center">
        <span
          className={`nav-item ${viewMode === 'venue' ? 'active' : ''}`}
          onClick={() => onNavChange('venue')}
        >
          Venue
        </span>
        <span
          className={`nav-item ${viewMode === 'addons' ? 'active' : ''}`}
          onClick={() => onNavChange('addons')}
        >
          Add-ons
        </span>
        <span
          className={`nav-item ${viewMode === 'meals' ? 'active' : ''}`}
          onClick={() => onNavChange('meals')}
        >
          Meals
        </span>
      </div>

      <div className="nav-right">
        <button className="details-button" onClick={onShowDetails}>
          Show Details
        </button>
      </div>
    </header>
  );
};

export default Header;

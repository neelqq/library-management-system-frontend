import React from 'react';
import './MenuCom.css';

const MenuCom = ({ onMenuClick }) => {
  return (
    <nav className="menu-nav">
      <h2>PCS Global Library</h2>
      <ul>
        <li onClick={() => onMenuClick('Home')}>Home</li>
        <li onClick={() => onMenuClick('Books')}>Books</li>
        <li onClick={() => onMenuClick('Members')}>Members</li>
        <li onClick={() => onMenuClick('Issue / Return')}>Issue / Return</li>
        <li>Settings</li>
      </ul>
    </nav>
  );
};

export default MenuCom;
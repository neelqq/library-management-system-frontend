import { useState } from 'react'
import MenuCom from './comp/MenuCom/MenuCom.jsx'
import ItemCom from './comp/ItemCom/ItemCom.jsx'

import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeComponent, setActiveComponent] = useState('Home');

  const handleMenuClick = (component) => {
    setActiveComponent(component);
  };

  return (
    <div className="app-container">
      <button className="menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        ☰ PCS Global Library
      </button>
      <div className={`menu-container ${isMenuOpen ? 'menu-open' : ''}`}>
        <MenuCom onMenuClick={handleMenuClick} />
      </div>
      <div className="item-container">
        <ItemCom activeComponent={activeComponent} />
      </div>
    </div>
  )
}

export default App

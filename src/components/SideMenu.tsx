import React, { useState } from 'react';
import './SideMenu.css';
import { SidebarNav } from './NavLinks';

const SideMenu: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="side-menu-toggle"
        aria-label="Abrir menu"
        onClick={() => setOpen(true)}
      >
        <span className="side-menu-icon">☰</span>
      </button>
      <nav className={`side-menu ${open ? 'open' : ''}`}>
        <button
          className="side-menu-close"
          aria-label="Fechar menu"
          onClick={() => setOpen(false)}
        >
          ×
        </button>
  <SidebarNav />
      </nav>
      {open && <div className="side-menu-backdrop" onClick={() => setOpen(false)} />}
    </>
  );
};

export default SideMenu;

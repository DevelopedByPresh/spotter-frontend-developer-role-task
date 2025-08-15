import React, { useState } from 'react';
import Sidebar from './sideBar';
import Navbar from './navBar';
import './header.css';

function Header({theme, setTheme}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="app">
      <Navbar toggleSidebar={toggleSidebar} theme={theme} setTheme={setTheme} />
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
    </div>
  );
}

export default Header;

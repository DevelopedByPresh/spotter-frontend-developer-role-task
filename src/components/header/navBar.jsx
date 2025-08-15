import React, { useState, useEffect, useRef } from 'react';
import LuggageIcon from '@mui/icons-material/Luggage';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import LocalHotelIcon from '@mui/icons-material/LocalHotel';
import HomeIcon from '@mui/icons-material/Home';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import AppsIcon from '@mui/icons-material/Apps';
import CheckIcon from '@mui/icons-material/Check';

import Logo from "../../images/logo-google.png"

import './header.css';



const Navbar = ({ toggleSidebar, theme, setTheme }) => {


  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const [selected, setSelected] = useState(3)
  const toggleDropdown = () => setIsOpen(prev => !prev);


  const options = [

    {
      id: 1,
      title: 'Use Device Default ',
      mode: 'default'
    },
    {
      id: 2,
      title: 'Dark Theme ',
      mode: 'dark'
    },
    {
      id: 3,
      title: 'Light Theme ',
      mode: 'light'
    }

  ]

  const SelectMode = (item) => {
    setSelected(item.id)
    setTheme(item.mode)



  }





  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);








  return (
    <nav className="navbar">


      <div className='nav-bar-container'>

        <div className='header-content'>

          <button className="hamburger" onClick={toggleSidebar}>
            <div className="bar" />
            <div className="bar" />
            <div className="bar" />

          </button>

          <img src={Logo} style={{ width: '70px', height: '50px', objectFit: 'contain', cursor: 'pointer' }} alt='logo' />


        </div>

        <div className='option-box'>

          <div className='option'>
            <LuggageIcon style={{ fontSize: '18px', color: '#4285F4' }} />
            <h3 className='title'>Travel</h3>
          </div>


          <div className='option'>
            <TravelExploreIcon style={{ fontSize: '18px', color: '#4285F4' }} />
            <h3 className='title'>Explore</h3>
          </div>



          <div className='option active'>
            <h4>✈️ </h4>
            <h3 className='title-active'>Flights</h3>
          </div>



          <div className='option'>
            <LocalHotelIcon style={{ fontSize: '18px', color: '#4285F4' }} />
            <h3 className='title'>Hotels</h3>
          </div>




          <div className='option-vacation'>
            <HomeIcon style={{ fontSize: '18px', color: '#4285F4' }} />
            <h3 className='title'>Vacation Rentals</h3>
          </div>




        </div>

      </div>

      <div className="dropdown-container" ref={dropdownRef}>

        <div style={{ display: 'flex', gap: '20px' }}>
          <DarkModeIcon style={{ fontSize: '18px', cursor: 'pointer' }} onClick={toggleDropdown} />
          <AppsIcon style={{ fontSize: '18px', cursor: 'pointer' }} />


        </div>



        {isOpen && (
          <div className="dropdown-menu">
            <h1 className='appearance'>Appearance</h1>
            <hr />

            {options.map((item) => (
              <div className='option-container' onClick={() => SelectMode(item)} key={item.id}>
                {selected === item.id ?
                  <CheckIcon style={{ fontSize: '18px' }} /> : ''}

                <h5 key={item.id}>{item.title}</h5>
              </div>

            ))}

          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

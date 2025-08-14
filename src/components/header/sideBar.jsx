import React from 'react';
import './header.css';

import LuggageIcon from '@mui/icons-material/Luggage';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import LocalHotelIcon from '@mui/icons-material/LocalHotel';
import HomeIcon from '@mui/icons-material/Home';
import TimelineIcon from '@mui/icons-material/Timeline';
import LanguageIcon from '@mui/icons-material/Language';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import EditLocationAltIcon from '@mui/icons-material/EditLocationAlt';
import SettingsIcon from '@mui/icons-material/Settings';
import FeedbackIcon from '@mui/icons-material/Feedback';
import HelpIcon from '@mui/icons-material/Help';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (

    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <ul>
        
        <li onClick={toggleSidebar}>
          <LuggageIcon style={{fontSize:'18px'}}/> 
         <h4 className='icon-title'>Travel</h4> 
          </li>
       

         <li onClick={toggleSidebar}>
          <TravelExploreIcon style={{fontSize:'18px'}}/> 
         <h4 className='icon-title'>Explore</h4> 
          </li>
       

         <li onClick={toggleSidebar} className='sidebar-active'>
            <h4>✈️ </h4>
         <h4 className='icon-title'>Flights</h4> 
          </li>
       

         <li onClick={toggleSidebar}>
          <LocalHotelIcon style={{fontSize:'18px'}}/> 
         <h4 className='icon-title'>Hotels</h4> 
          </li>

          
         <li onClick={toggleSidebar}>
          <HomeIcon style={{fontSize:'18px'}}/> 
         <h4 className='icon-title'>Vacation Rentals</h4> 
          </li>
          <br/>
          <hr/>
       

        <li onClick={toggleSidebar}>
          <TimelineIcon style={{fontSize:'18px'}}/> 
         <h4 className='icon-title'>Tracked Flight Prices</h4> 
          </li>
       

         <li onClick={toggleSidebar}>
          <LanguageIcon style={{fontSize:'18px'}}/> 
         <h4 className='icon-title'>Change Language</h4> 
          </li>
       

         <li onClick={toggleSidebar}>
          <CreditCardIcon style={{fontSize:'18px'}}/> 
         <h4 className='icon-title'>Change Currency</h4> 
          </li>

          
         <li onClick={toggleSidebar}>
          <EditLocationAltIcon style={{fontSize:'18px'}}/> 
         <h4 className='icon-title'>Change Location</h4> 
          </li>
          <br/>

          <hr/>
      


           <li onClick={toggleSidebar}>
          <SettingsIcon style={{fontSize:'18px'}}/> 
         <h4 className='icon-title'>Flights Settings</h4> 
          </li>
       

         <li onClick={toggleSidebar}>
          <FeedbackIcon style={{fontSize:'18px'}}/> 
         <h4 className='icon-title'>Feedback</h4> 
          </li>

          
         <li onClick={toggleSidebar}>
          <HelpIcon style={{fontSize:'18px'}}/> 
         <h4 className='icon-title'>Help</h4> 
          </li>



      </ul>
    </div>
  );
};

export default Sidebar;

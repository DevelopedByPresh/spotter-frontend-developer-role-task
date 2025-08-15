import React, { useState } from 'react'
import LanguageIcon from '@mui/icons-material/Language';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import ExpandCircleDownIcon from '@mui/icons-material/ExpandCircleDown';
import ArrowCircleUpIcon from '@mui/icons-material/ArrowCircleUp';

import PaymentIcon from '@mui/icons-material/Payment';




export const Footer = () => {



    const [showIntl, setShowIntl] = useState(true);
    const [showExplore, setShowExplore] = useState(true);
    const [expandedSubMenus, setExpandedSubMenus] = useState({});


    const internationalSites = [
        'Google Flights - United States (en-US)',
        'Google Voos - Brasil (pt-BR)',
        'Google Flights - Canada (en)',
        'Google Flights - United Kingdom (en-GB)',
        'Google Flights - India (en)',
        'Google Flights - France (fr)',
        'Google Flüge - Deutschland (de)',
        'Google Vuelos - España (es)',
        'Google Flights - Australia (en)',
        'Google Flights - México (es)',
    ];




    const exploreFlights = [
        {
            title: 'Popular departures from Nigeria',
            items: [
                'Flights from Lagos',
                'Flights from Abuja',
                ' Flights from Port Harcourt',
                'Flights from Kano',
                'Flights from Enugu',
                'Flights from Asaba',
            ]
        },
        {
            title: 'Popular routes from Nigeria',
            items: [
                "Flights from Lagos to London",
                "Flights from Lagos to Tokyo",
                "Flights from Lagos to New York",
                "Flights from Lagos to Washington",
                "Flights from Lagos to Paris",
                "Flights from Lagos to Dubai",
                "Flights from Lagos to Milan",
                "Flights from Lagos to Istanbul",
                "Flights from Lagos to Riyadh",
                "Flights from Lagos to Mumbai",
                "Flights from Lagos to Buenos Aires",
                "Flights from Lagos to Singapore"
            ]
        },
        {
            title: 'Popular destinations from Nigeria',
            items: [
                "Flights to London",
                "Flights to Tokyo",
                "Flights to New York",
                "Flights to Washington",
                "Flights to Milan",
                "Flights to Paris"
            ]
        },
        {
            title: 'Popular regions from Nigeria',
            items: [
                "Flights to United States",
                "Flights to Brazil",
                "Flights to India",
                "Flights to Japan",
                "Flights to Australia",
                "Flights to United Kingdom"
            ]
        }
    ];



    const toggleSubMenu = (title) => {
        setExpandedSubMenus((prev) => ({
            ...prev,
            [title]: !prev[title]
        }));
    };




















    return (
        <div style={{ marginTop: '30px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 500 }}>Find cheap flights on popular routes</h2>


            <div>

                <div className='footer-container'>

                    <ul>
                        <li>Flights from New York To London</li>
                        <li>Flights from New York to Rome</li>
                        <li>Flights from  Toronto to London</li>
                        <li>Flights from London to Tokyo </li>
                        <li>Flights from New York to Los Angeles </li>
                        <li>Flights from London to Instanbul </li>
                        <li>Flights from London to Berlin </li>
                    </ul>


                    <ul>
                        <li>Flights from New York To London</li>
                        <li>Flights from New York to Rome</li>
                        <li>Flights from  Toronto to London</li>
                        <li>Flights from London to Tokyo </li>
                        <li>Flights from New York to Los Angeles </li>
                        <li>Flights from London to Instanbul </li>
                        <li>Flights from London to Berlin </li>
                    </ul>




                    <ul>
                        <li>Flights from New York To London</li>
                        <li>Flights from New York to Rome</li>
                        <li>Flights from  Toronto to London</li>
                        <li>Flights from London to Tokyo </li>
                        <li>Flights from New York to Los Angeles </li>
                        <li>Flights from London to Instanbul </li>
                        <li>Flights from London to Berlin </li>
                    </ul>


                </div>
                <br />
                <br />

                <hr />






                <div className='footer-section1'>


                    <div className='footer-item'>
                        <LanguageIcon style={{ fontSize: '15px', color: '#4285F4' }} /> <h4 style={{ fontWeight: 300, color: '#4285F4', fontSize: '12px' }}>Language . English (United States)</h4>
                    </div>

                    <div className='footer-item1'>
                        <LocationPinIcon style={{ fontSize: '15px', color: '#4285F4' }} /> <h4 style={{ fontWeight: 300, color: '#4285F4', fontSize: '12px' }}>Location . Nigeria</h4>
                    </div>


                    <div className='footer-item1'>
                        <PaymentIcon style={{ fontSize: '15px', color: '#4285F4' }} /> <h4 style={{ fontWeight: 300, color: '#4285F4', fontSize: '12px' }}>Currency . NGN</h4>
                    </div>



                </div>



                <div className='footer-section2'>
                    <p style={{ maxWidth: '500px', marginTop: '10px', color: '#4c4d4eff', fontWeight: 100, fontSize: '12px' }}>Current language and currency options applied: English (United States) - Nigeria - NGN Displayed currencies may differ from the currencies used to purchase flights. <span>Learn more</span> </p>

                </div>


                <div className='footer-section3'>
                    <ul>
                        <li>About</li>
                        <li>Privacy</li>
                        <li>Terms</li>
                        <li>Join User Studies</li>
                        <li>Feedback</li>
                        <li>Help Center</li>

                    </ul>

                </div>

                <br />
                <br />

                <hr />



                <div className="footer-menu">
                    <div className="column">
                        <h4 onClick={() => setShowIntl(!showIntl)}>
                            International sites <span>{showIntl ? <ArrowCircleUpIcon /> : <ExpandCircleDownIcon />}</span>
                        </h4>
                        {showIntl && (
                            <ul>
                                {internationalSites.map((site, idx) => (
                                    <li key={idx}>{site}</li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="column">
                        <h4 onClick={() => setShowExplore(!showExplore)}>
                            Explore flights <span>{showExplore ? <ArrowCircleUpIcon /> : <ExpandCircleDownIcon />}</span>
                        </h4>
                        {showExplore && (
                            <ul>
                                {exploreFlights.map(({ title, items }) => (
                                    <li key={title}>
                                        <div className="sub-toggle" onClick={() => toggleSubMenu(title)}>
                                            {title} <span>{expandedSubMenus[title] ? <ArrowCircleUpIcon /> : <ExpandCircleDownIcon />}</span>
                                        </div>
                                        {expandedSubMenus[title] && (
                                            <ul className="sub-dropdown">
                                                {items.map((item, idx) => (
                                                    <li key={idx} className="sub-item">{item}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>




















            </div>






        </div>

    )
}


export default Footer
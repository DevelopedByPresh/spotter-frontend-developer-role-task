import React, { useState, useEffect } from 'react'

import "./main.css"
import backgroundImage from "../../images/bg.png"

import {
  Box,
  Paper,
  Typography,
  FormControl,
  Select,
  MenuItem,
  TextField,
  IconButton,
  Button,
} from '@mui/material';

import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import SearchIcon from '@mui/icons-material/Search';
import TripOriginIcon from '@mui/icons-material/TripOrigin';
import RoomIcon from '@mui/icons-material/Room';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import TimelineIcon from '@mui/icons-material/Timeline';

import InfoOutlineIcon from '@mui/icons-material/InfoOutline';
import NotificationAddIcon from '@mui/icons-material/NotificationAdd';


import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";


import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import Modal from '@mui/material/Modal';


import { GetNearbyAirports } from '../../slice/AirportSlice'
import { useSelector, useDispatch } from 'react-redux';
import insight from "../../images/insight3.png"
import book from "../../images/book.png"
import price from "../../images/prices.png"






const Main = () => {

  const dispatch = useDispatch()


  const [tripType, setTripType] = useState('Round trip');
  const [passengers, setPassengers] = useState(1);
  const [travelClass, setTravelClass] = useState('Economy');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [departure, setDeparture] = useState(null);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const tripTypes = ['Round trip', 'One way', 'Multi-city'];
  const passengerOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const classes = ['Economy', 'Premium economy', 'Business', 'First'];
  const [option, setOption] = useState('insight')






  useEffect(() => {
    if (!navigator.geolocation) {
      console.log('Geolocation is not supported by your browser.');
      alert('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (err) => {
        setError(err.message);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );
  }, []);




  // useEffect(() => {
  //   if (location) {
  //     dispatch(GetNearbyAirports({ lat: location?.latitude, lng: location?.longitude, locale: 'en-US' }))

  //   }
  // }, [location])





  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 300,
    bgcolor: 'white',
    boxShadow: 24,
    p: 3,
  };





  const swapLocations = () => {
    setFrom(to);
    setTo(from);
  };






  return (
    <div className="container">
      <div className="content">
        <img src={backgroundImage} style={{ maxWidth: '100%', height: '80%' }} alt='google' />

        <h1 className='flights'>Flights</h1>






        {/* Round Trip search form start */}

        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <Box
            sx={{
              maxWidth: 1200,
              mx: 'auto',
              mt: 5,
              px: 0.2,
              position: 'relative'


            }}
          >

            <Paper
              elevation={3}
              sx={{
                borderRadius: 3,
                p: 3,
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
                backgroundColor: '#fff',

              }}
            >
              {/* Top select row */}
              <Box
                sx={{
                  display: 'flex',
                  gap: 1,
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  fontSize: '0.4rem',
                  color: '#3c4043',

                }}
              >
                <FormControl size="small" sx={{ minWidth: 130 }}>
                  <Select
                    labelId="trip-type-label"
                    value={tripType}
                    onChange={(e) => setTripType(e.target.value)}

                    sx={{
                      '.MuiOutlinedInput-notchedOutline': {
                        borderStyle: 'none'
                      },
                      fontWeight: 400,
                      color: '#3c4043',
                      '& .MuiSelect-icon': {
                        color: '#5f6368',
                      },
                    }}
                  >
                    {tripTypes.map((type) => (
                      <MenuItem key={type} value={type}>
                        {type}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 100, display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                  <PersonOutlineIcon sx={{ mr: 0.5, color: '#5f6368' }} />
                  <Select
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    variant="standard"
                    sx={{
                      '.MuiOutlinedInput-notchedOutline': { borderStyle: 'none' },
                      '& .MuiSelect-select': { paddingLeft: 0, paddingRight: 0, fontWeight: 400, color: '#3c4043' },
                      '& .MuiSelect-icon': { color: '#5f6368' },
                    }}
                  >
                    {passengerOptions.map((p) => (
                      <MenuItem key={p} value={p}>
                        {p}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 130 }}>

                  <Select

                    value={travelClass}
                    onChange={(e) => setTravelClass(e.target.value)}
                    // label="Class"
                    sx={{
                      '.MuiOutlinedInput-notchedOutline': {
                        borderStyle: 'none',
                      },
                      fontWeight: 400,
                      color: '#3c4043',
                      '& .MuiSelect-icon': {
                        color: '#5f6368',
                      },
                    }}
                  >
                    {classes.map((c) => (
                      <MenuItem key={c} value={c}>
                        {c}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>














              {/* Flight route and dates */}
              <Box
                sx={{
                  display: 'flex',
                  gap: 1,
                  flexWrap: 'wrap',
                  alignItems: 'center',
                }}
              >
                {/* From input */}
                <TextField
                  size="small"
                  placeholder="Where from?"
                  variant="outlined"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <TripOriginIcon
                        sx={{ color: '#5f6368', mr: 1 }}
                        fontSize="small"
                      />
                    ),
                    sx: {
                      borderTopRightRadius: 0,
                      borderBottomRightRadius: 0,
                    },
                  }}
                  sx={{ flexGrow: 1, minWidth: 160 }}
                />

                {/* Swap button */}
                <IconButton
                  aria-label="swap locations"
                  onClick={swapLocations}
                  sx={{
                    border: '1px solid #dadce0',
                    borderRadius: 0,
                    height: 40,
                    px: 1,
                    bgcolor: '#f1f3f4',
                    '&:hover': { bgcolor: '#e8eaed' },
                  }}
                >
                  <SwapHorizIcon fontSize="medium" />
                </IconButton>

                {/* To input */}
                <TextField
                  size="small"
                  placeholder="Where to?"
                  variant="outlined"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <RoomIcon
                        sx={{ color: '#5f6368', mr: 1 }}
                        fontSize="small"
                      />
                    ),
                    sx: {
                      borderTopLeftRadius: 0,
                      borderBottomLeftRadius: 0,
                    },
                  }}
                  sx={{ flexGrow: 1, minWidth: 160 }}
                />

                {/* Departure date */}
                <DatePicker
                  label="Departure"
                  value={departure}
                  onChange={(newVal) => setDeparture(newVal)}
                  renderInput={(params) => (
                    <TextField
                      fullWidth
                      {...params}
                      size="small"
                      variant="outlined"
                      slotProps={{ textField: { sx: { width: '300px' } } }}
                      sx={{ width: '300px' }}
                      InputProps={{
                        ...params.InputProps,
                        startAdornment: (
                          <>
                            <CalendarTodayIcon
                              sx={{ color: '#5f6368', mr: 1 }}
                              fontSize="small"
                            />
                            {params.InputProps.startAdornment}
                          </>
                        ),
                      }}
                    />
                  )}
                />




              </Box>
            </Paper>

            {/* Floating explore button */}
            <Box
              sx={{
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
                bottom: -18



              }}
            >
              <Button
                variant="contained"
                sx={{
                  borderRadius: 20,
                  px: 4,
                  py: 1,
                  backgroundColor: '#1a73e8',
                  boxShadow:
                    '0 3px 8px rgb(26 115 232 / 0.6), 0 0 15px rgb(26 115 232 / 0.4)',
                  fontWeight: 400,
                  fontSize: '0.7rem',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#155ab6',
                    boxShadow:
                      '0 4px 10px rgb(21 90 182 / 0.8), 0 0 20px rgb(21 90 182 / 0.6)',
                  },
                }}
                startIcon={
                  <SearchIcon />
                }
              >
                Explore
              </Button>
            </Box>
          </Box>
        </LocalizationProvider>


        {/* Round Trip search form end */}


        {/* modal start */}
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <Typography id="modal-modal-description" sx={{ mt: 1, fontSize: 11 }}>
              These suggestions are based on the cheapest fares to popular destinations in the next six months.
              Prices include required taxes + fees for 1 adult. Optional charges and bag fees may apply.
            </Typography>
          </Box>
        </Modal>

        {/* modal stop */}



        {/* map section start */}

        <div className="map-section">

          <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'row', gap: '10px' }}>

            <h2 style={{ fontSize: '18px', fontWeight: 500 }}>Find cheap flights from nearby cities to anywhere</h2>

            <InfoOutlineIcon style={{ fontSize: '15px', cursor: 'pointer' }} onClick={handleOpen} />

          </div>

          <div style={{ marginTop: '20px', display: 'flex', gap: '15px' }}>

            <div className='item actives'>
              <h4 style={{ fontWeight: 300, fontSize: '13px' }}>Lagos</h4>
            </div>

            <div className='item'>
              <h4 style={{ fontWeight: 300, fontSize: '13px' }}>Ibadan</h4>
            </div>

          </div>






          <div className="map-wrapper">
            <div className="map-overlay" />
            <button className="overlay-button" >
              Explore Destinations
            </button>

            <MapContainer
              center={[51.505, -0.09]}
              zoom={13}
              scrollWheelZoom={true}
              className="map-container"
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
            </MapContainer>

          </div>


        </div>

        {/* map section end */}

        {/* Useful tools start */}



        <div style={{ marginTop: '40px' }}>

          <h2 style={{ fontSize: '18px', fontWeight: 500 }}>Useful tools to help you find the best flight deals</h2>

          <div className='card-container'>


            <div style={{ marginTop: '10px' }}>


              <div className="info-box" onClick={() => setOption('insight')}>
                <div className="icon">
                  <CalendarMonthIcon style={{ color: "#1a73e8", fontSize: '30px' }} />
                </div>
                <div className="content1">
                  <strong>Find the cheapest days to fly</strong>
                  <p>The Date grid and Price graph make it easy to find the best flight deals</p>
                </div>
              </div>



              <div className="info-box1" onClick={() => setOption('book')}>
                <div className="icon">
                  <TimelineIcon style={{ color: "#1a73e8", fontSize: '30px' }} />
                </div>
                <div className="content1">
                  <strong>Know when to book with price insights</strong>
                  <p>Price history and trend data show you the best time to book your airline ticket to get the cheapest price for your flight</p>
                </div>
              </div>




              <div className="info-box1" onClick={() => setOption('prices')}>
                <div className="icon">
                  <NotificationAddIcon style={{ color: "#1a73e8", fontSize: '30px' }} />
                </div>
                <div className="content1">
                  <strong>Track flight prices for a trip</strong>
                  <p>Not ready to book yet? Observe price changes for a route or flight and get notified when prices drop.</p>
                </div>
              </div>

            </div>





            {option === 'insight' &&
              <div className='insight'>

                <strong style={{ fontSize: '16px', fontWeight: 400 }}>Insightful tools help you choose your trip dates</strong>
                <p style={{ maxWidth: '500px', marginTop: '10px', fontWeight: 200, fontSize: '11px' }}>If your travel plans are flexible, use the form above to start searching for a specific trip. Then, play around with the <strong style={{ fontWeight: 900 }}> Date grid</strong> and <strong style={{ fontWeight: 900 }}>Price graph</strong>  options on the Search page to find the cheapest days to fly and book your tickets.</p>


                <div className='image-container' >

                  <img src={insight} alt='insight' />


                </div>

              </div>}







            {option === 'book' &&
              <div className='insight'>

                <strong style={{ fontSize: '16px', fontWeight: 400 }}>Get smart insights about flight prices</strong>
                <p style={{ maxWidth: '500px', marginTop: '10px', fontWeight: 200, fontSize: '11px' }}>Real-time insights can tell you if a ticket price is lower or higher than usual, and if the fare you’re seeing is a good price. So, you don’t have to worry about paying too much for a flight or missing out on the cheapest time to book. On some routes, you might also see historical data that helps you better understand how flight prices vary over time.</p>


                <div className='image-container' >

                  <img src={book} alt='book' />


                </div>

              </div>}






            {option === 'prices' &&
              <div className='insight'>

                <strong style={{ fontSize: '16px', fontWeight: 400 }}>Monitor flight prices and make sure you never miss a price change</strong>
                <p style={{ maxWidth: '500px', marginTop: '10px', fontWeight: 200, fontSize: '11px' }}>Effortlessly track prices for specific travel dates or for any dates, if your plans are flexible, to uncover the best deals. You can easily set up tracking for multiple routes while searching for flights and opt-in to receive email updates when the price changes. Once that's done, you can come back to your <a href="" style={{ textDecoration: 'none', color: '#4285F4' }}>Tracked Flights page</a>  to monitor prices whenever you like, or relax knowing you’ll never miss a flight deal.</p>


                <div className='image-container' >

                  <img src={price} alt='price' />


                </div>

              </div>}



          </div>

        </div>

        {/* Useful tools end */}









        <div className='item'>
          <h4 style={{ fontWeight: 300, fontSize: '13px' }}>Ibadan</h4>
        </div>


        <div className='item'>
          <h4 style={{ fontWeight: 300, fontSize: '13px' }}>Ibadan</h4>
        </div>

        <div className='item'>
          <h4 style={{ fontWeight: 300, fontSize: '13px' }}>Ibadan</h4>
        </div>



























      </div>
    </div>
  )
}



export default Main
import React, { useState } from 'react'
// import DatePicker from 'react-datepicker';

import "./main.css"
import backgroundImage from "../../images/bg.png"

import {
  Box,
  Paper,
  Typography,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  TextField,
  IconButton,
  Button,
} from '@mui/material';

import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import PersonIcon from '@mui/icons-material/Person';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import FlightLandIcon from '@mui/icons-material/FlightLand';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import SearchIcon from '@mui/icons-material/Search';
import TripOriginIcon from '@mui/icons-material/TripOrigin';
import RoomIcon from '@mui/icons-material/Room';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';

import InfoOutlineIcon from '@mui/icons-material/InfoOutline';


import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import Modal from '@mui/material/Modal';






const Main = () => {


  const [tripType, setTripType] = useState('Round trip');
  const [passengers, setPassengers] = useState(1);
  const [travelClass, setTravelClass] = useState('Economy');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [departure, setDeparture] = useState(null);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);



  const tripTypes = ['Round trip', 'One way', 'Multi-city'];
  const passengerOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const classes = ['Economy', 'Premium economy', 'Business', 'First'];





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
        <img src={backgroundImage} style={{ maxWidth: '100%', height: '80%' }} alt='image' />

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

            <h2 style={{ fontSize: '18px', fontWeight: 500 }}>Find cheap flights from {from} to anywhere</h2>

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






          <MapContainer center={[51.505, -0.09]} zoom={13} style={{ height: "200px", width: "100%", marginTop: '30px' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[51.505, -0.09]}>
              <Popup>A pretty CSS3 popup.<br />Easily customizable.</Popup>
            </Marker>


          </MapContainer>





          <div className='item'>
            <h4 style={{ fontWeight: 300, fontSize: '13px' }}>Ibadan</h4>
          </div>


          <div className='item'>
            <h4 style={{ fontWeight: 300, fontSize: '13px' }}>Ibadan</h4>
          </div>



        </div>

        {/* map section end */}























      </div>
    </div>
  )
}



export default Main
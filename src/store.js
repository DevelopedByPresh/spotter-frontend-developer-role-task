import { configureStore } from "@reduxjs/toolkit";

import AirportSlice from './slice/AirportSlice';





const store = configureStore({
    reducer:{
      
        airport:AirportSlice,
     
    }
})


export default store

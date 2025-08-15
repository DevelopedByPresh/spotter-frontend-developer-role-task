import { configureStore } from "@reduxjs/toolkit";

import HotelSlice from './slice/HotelSlice';





const store = configureStore({
    reducer:{
      
        hotel:HotelSlice,
     
    }
})


export default store

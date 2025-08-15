import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'




const baseUrl = 'https://sky-scrapper.p.rapidapi.com/api/v1/hotels/nearbyMap'


const initialState = {

    loading: false,
    message: null,
    error: null,
    data: []

}


export const GetNearbyHotels = createAsyncThunk('getNearbyAirports', async (params, thunkAPI) => {

    const { data } = await axios({
        method: 'get',
        url: `${baseUrl}`,
        params,
        headers: {
            'x-rapidapi-key': process.env.REACT_APP_API_KEY,
            'x-rapidapi-host': 'sky-scrapper.p.rapidapi.com'

        }
    })


    return data?.data?.poiInfo
})



















const HotelSlice = createSlice({
    name: 'getNearbyAirports',
    initialState,

    reducers: {
        ClearError: (state, action) => {
            state.error = null
        },

        ClearMessage: (state, action) => {
            state.message = null

        }
    },


    extraReducers: (builders) => {
        builders.addCase(GetNearbyHotels.pending, (state, action) => {
            state.loading = true;
        })

        builders.addCase(GetNearbyHotels.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload

        })


        builders.addCase(GetNearbyHotels.rejected, (state, action) => {
            state.loading = false




        })



    },










})



export default HotelSlice.reducer

export const { ClearError, ClearMessage } = HotelSlice.actions





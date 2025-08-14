import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'



const baseUrl = 'https://sky-scrapper.p.rapidapi.com/api/v1/flights/getNearByAirports'


const initialState = {

    loading: false,
    message: null,
    error: null,
    data: []

}


export const GetNearbyAirports = createAsyncThunk('getNearbyAirports', async () => {

    const { data } = await axios({
        method: 'get',
        url: `${baseUrl}`,
        params: {
            lat: '19.242218017578125',
            lng: '72.85846156046128',
            locale: 'en-US'
        },
        headers: {
            'x-rapidapi-host': 'sky-scrapper.p.rapidapi.com'
        }
    })

    return data
})



















const AirportSlice = createSlice({
    name: 'update-profile',
    initialState,

    reducers: {
        ClearError: (state, action) => {
            state.error = null
        },

        ClearMessage: (state, action) => {
            state.message = null

        }
    },


    extraReducers:(builders)=>{
        builders.addCase(GetNearbyAirports.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(GetNearbyAirports.fulfilled, (state, action)=>{
            state.loading = false;
            state.data = action.payload

        })


        builders.addCase(GetNearbyAirports.rejected, (state,action)=>{
            state.loading = false
         



        })



    },










})



export default AirportSlice.reducer

export const { ClearError, ClearMessage } = AirportSlice.actions





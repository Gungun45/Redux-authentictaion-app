import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API } from "../api/axios";
const initialState={
   userData:null,
   isLoading:false,
   isSuccess:false,
   isError:false
}
//login
export const Login=createAsyncThunk('login',async(params,thunkApi)=>{
    console.log(params)
    try {
        const response = await API.post('auth/login',params);
        console.log(response)
        return response.data;
        // return thunkApi.fulfillWithValue('')// it return the value which I want to send to the user 
    } 
    catch (error) {
        console.log(error)
        return thunkApi.rejectWithValue(error)
    }
   
})


 const AuthSlice=createSlice({
    name:'AuthSlice',
    initialState,
    reducers:{
    
    },
    extraReducers:(builder)=>{
      builder.addCase(Login.pending,(state)=>{
        state.isLoading=true
      })
      builder.addCase(Login.fulfilled,(state,action)=>{
        state.isLoading=false
        state.isSuccess=true
        state.userData=action.payload;
      })
      builder.addCase(Login.rejected,(state)=>{
        state.isLoading=false
        state.isError=true
      })
    }
})
export default AuthSlice.reducer
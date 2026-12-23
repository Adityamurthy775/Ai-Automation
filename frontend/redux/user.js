import { createSlice } from '@reduxjs/toolkit'


// Define the initial state using that type


export const userslice = createSlice({
  name: 'user',

  initialState:{
    UserData:null
  },
  reducers: {
    setUserData:(state,action)=>{
      state.UserData=action.payload
    }
}
})

// Action creators are generated for each case reducer function
export const {setUserData } = userslice.actions
export default userslice.reducer

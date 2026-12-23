import { configureStore } from '@reduxjs/toolkit'
import userReducer from './user.js'
import agentReducer from './agentSlice.js'
export const store = configureStore({
  reducer: {
    user:userReducer,
    agent:agentReducer
  }
})

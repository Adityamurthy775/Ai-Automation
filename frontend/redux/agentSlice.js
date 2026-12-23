import { createSlice } from '@reduxjs/toolkit'


// Define the initial state using that type


export const agnetslice = createSlice({
  name: 'agent',

  initialState: {
    agents: [],
    selectedAgent: "",
    agentloading: false
  },
  reducers: {
    setAgent: (state, action) => {
      state.agents = action.payload
    },
    setSelectedAgnet: (state, action) => {
      state.selectedAgent = action.payload
    },
    setagentloading: (state, action) => {
      state.agentloading = action.payload
    },
    setDelete: (state, action) => {
      const id = action.payload
      state.agents = state.agents.filter((a) => a?._id !== id)
    }
  }
})

// Action creators are generated for each case reducer function
export const { setAgent, setSelectedAgnet, setagentloading,setDelete } = agnetslice.actions
export default agnetslice.reducer

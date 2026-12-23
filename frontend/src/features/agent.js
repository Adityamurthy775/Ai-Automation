import { api } from "@/api.js";


export const createAgent=async(agent)=>{
  const {data}=await api.post("/agent/create",agent)
  console.log(data)
  return data
}
export const getAllAgents=async()=>{
    const {data}=await api.get("/agent/all")
    return data.payload
}

export const getAgentById=async(id)=>{
    try {
    const {data}=await api.get(`/agent/agents/:${id}`)

    return data
  } catch (error) {
    console.log(error)
  }
}


export const deleteAgent=async(id)=>{
    const {data}=await api.delete(`/agent/delete/${id}`)
    return data
}

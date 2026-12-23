import { api } from "@/api.js";


export const login=async(token)=>{
  try {
    const {data}=await api.post("/auth/login",{token})
    return data
  } catch (error) {
    console.log(error)
  }
}
export const logout=async()=>{
    try {
    const {data}=await api.post("/auth/logout")
 
    return data
  } catch (error) {
    console.log(error)
  }
}

export const me=async()=>{
    try {
    const {data}=await api.get("/auth/me")

    return data
  } catch (error) {
    console.log(error)
  }
}

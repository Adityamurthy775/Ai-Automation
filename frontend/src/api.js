import axios, { create } from "axios";

export const api=create({
  baseURL:import.meta.env.VITE_SERVER_URL,
  withCredentials:true
})

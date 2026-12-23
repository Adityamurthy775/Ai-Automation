import { api } from "@/api.js";


export const chat = async (prompt, agentId) => {
  const { data } = await api.post("/chat", { prompt, agentId })
  return data
}

export const agentChat = async (prompt, agent) => {
  const { data } = await api.post("/chat/agent", { prompt, agent })
 
  return data
}

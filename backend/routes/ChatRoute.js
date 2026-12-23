 import exp from 'express'
 import { createAgent,getAgentById, AllAgenst,deleteAgent } from '../controllers/Agentcontroller.js'
 import { protect } from '../middleware/protect.js'
import { agentChart, chart } from '../controllers/Chatcontroller.js'
 export const chat_route=exp.Router()


chat_route.post('/',protect,chart)
chat_route.post('/agent',protect,agentChart)



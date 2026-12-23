 import exp from 'express'
 import { createAgent,getAgentById, AllAgenst,deleteAgent } from '../controllers/Agentcontroller.js'
 import { protect } from '../middleware/protect.js'
 export const agent_route=exp.Router()


agent_route.post('/create',protect,createAgent)
agent_route.get('/all',protect,AllAgenst)
agent_route.get('/agents/:id',protect,getAgentById)
agent_route.delete('/delete/:id',protect,deleteAgent)



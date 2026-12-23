import exp from 'express'
import { config } from 'dotenv'
import {ConnectDB} from './database/database.js'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import {auth_route} from './routes/AuthRoute.js'
import {agent_route} from './routes/AgentRoutes.js'
import {chat_route} from './routes/ChatRoute.js'

config()

//create the instance
const app=exp()
app.use(exp.json())
app.use(cors({
  origin:"http://localhost:5173",
  credentials:true
}))
app.use(cookieParser())
//get the port from the env
const PORT =process.env.PORT||4000

app.use('/auth',auth_route)
app.use('/agent',agent_route)
app.use('/chat',chat_route)



app.listen(PORT,()=>{
  ConnectDB()
  console.log("server is running at ",PORT)
})


import exp from 'express'
import { login,logout, me } from '../controllers/authcontroller.js'
import { protect } from '../middleware/protect.js'
export const auth_route=exp.Router()


auth_route.post('/login',login)
auth_route.get('/logout',logout)
auth_route.get('/me',protect,me)



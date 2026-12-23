import { usermodel } from "../module/usermodel.js"
import jwt from "jsonwebtoken"
export const protect=async(req,res,next)=>{
  try {
    const token=req.cookies.token
    if(!token){
      return res.status(404).json({
        message:"unauthorized"
      })
    }
    const decoded=jwt.verify(token,process.env.jwt_secret)
    const user=await usermodel.findById(decoded.userid)
    if(!user){
      return res.status(404).json({
        message:"unauthorized"
      })
    }
    req.user=user
    next()
  } catch (error) {
    return res.status(500).json({message:"error from protection"})
  }
}

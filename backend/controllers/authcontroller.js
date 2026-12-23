import { app } from "../auth/firebase.js"
import {getAuth} from 'firebase-admin/auth'
import {usermodel} from '../module/usermodel.js'
import jwt from 'jsonwebtoken'
import {protect} from '../middleware/protect.js'
export const login=async(req,res)=>{
  try {
    const {token}=req.body
    if(!token){
      return res.status(400).json({
        message:"token not found"
      })
    }
    const decoded=await getAuth(app).verifyIdToken(token)
    const user=await usermodel.findOneAndUpdate(
      {firebaseid:decoded.uid},
      {
        $set:{
          name:decoded.name,
          email:decoded.email,
          profilepicture:decoded.picture
        },
        $setOnInsert:{
          firebaseid:decoded.uid
        }
      },{upsert:true,returnDocument:"after"}
    )
    const cookie_token=jwt.sign({userid:user._id},process.env.jwt_secret,{expiresIn:"7d"})
    res.cookie("token",cookie_token,{
      httpOnly:true,
      secure:false,
      sameSite:"strict",
      maxAge:7*24*60*60*1000
    })
    return res.status(200).json({
      message:"user created",
      payload:user
    })
  } catch (error) {
    return res.status(500).json({
      message:`error occured ${error}`
    })
  }
}


export const logout=async(req,res)=>{
  try {
    res.clearCookie("token",{
      httpOnly:true,
      secure:false,
      sameSite:"strict",
      maxAge:7*24*60*60*1000
    })
    return res.status(200).json({message:"logout sucessfull"})
  } catch (error) {
    return res.status(500).json({
      message:`error occured ${error}`
    })
  }
}


export const me=async(req,res)=>{
  try {
    const user=req.user
    return res.status(200).json(user)
  } catch (error) {
    return res.status(500).json({message:"me error"})
  }
}


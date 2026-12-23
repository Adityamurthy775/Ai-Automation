import { connect } from "mongoose";
import { config } from 'dotenv'
config()
const mongo_url=process.env.MONGO_URI
export const ConnectDB=async()=>{
  try {
    await connect(mongo_url)
  console.log("connection to db is sucessfull")
  } catch (error) {
    console.log("error occured",error)
  }
}

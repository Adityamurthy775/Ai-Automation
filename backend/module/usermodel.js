import { Schema,model } from "mongoose";

const userschema=new Schema({
  firebaseid:{
    type:String,
    required:true,
    unique:true
  },
  name:{
    type:String,
    required:true,
    trim:true
  },
  email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true,
    trim:true
  },
  profilepicture:{
    type:String,
    default:""
  }

})

export const usermodel = model("user",userschema)

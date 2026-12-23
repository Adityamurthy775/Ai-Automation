import {model,Schema, Types} from 'mongoose'

const agentschema=new Schema({
  userid:{
    type:Types.ObjectId,
    ref:"user",
    required:true
  },
  name:{
    type:String,
    required:true,
    unique:true
  },
  knowledgeBase:{
    type:String,
    required:true
  },
  instructions:{
    type:String,
    required:true
  },
  tools:[
    {
      type:String,
      trim:true
    }
  ],
  isActive:{
    type:Boolean,
    default:true
  }
})

export const AgentModel=model("agent",agentschema)

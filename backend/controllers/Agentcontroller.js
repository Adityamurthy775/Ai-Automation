import {AgentModel} from '../module/AgentModel.js'

export const createAgent=async(req,res)=>{
  try {
    const {name,knowledgeBase,instructions,tools}=req.body
    if(!name?.trim()||!knowledgeBase?.trim()||!instructions?.trim()||!Array.isArray(tools)){
      return res.status(400).json({
        message:"sent all the information"
      })
    }
    const userid=req.user?._id
    const agentName = name.trim()
    const existingAgent = await AgentModel.findOne({ name: agentName })
    if (existingAgent) {
      return res.status(409).json({ message: "Name already exists" })
    }
    const agent=await AgentModel.create({
      name:agentName,knowledgeBase:knowledgeBase.trim(),instructions:instructions.trim(),tools,userid
    })
    return res.status(201).json({message:"Agent is created"})
  } catch (error) {
    if (error?.code === 11000 && error.keyPattern?.name) {
      return res.status(409).json({ message: "Name already exists" })
    }
    console.error("Failed to create agent:", error)
    res.status(500).json({ message: "Unable to create the agent" })
  }
}


export const AllAgenst=async(req,res)=>{
  try {
    const userid=req.user?._id
    const agent=await AgentModel.find({
      userid
    })
    return res.status(200).json({message:"Agents",payload:agent})
  } catch (error) {
    res.status(500).json({message:`error occured at get all agent ${error}`})
  }
}

export const getAgentById=async(req,res)=>{
  try {
    const agentid=req.params.id
    const agent=await AgentModel.find(agentid)
    return res.status(200).json({message:"Agents",payload:agent})
  } catch (error) {
    res.status(500).json({message:`error occured at get  agent by id ${error}`})
  }
}



export const deleteAgent=async(req,res)=>{
  try {
    const agentid=req.params.id
    const agent=await AgentModel.findByIdAndDelete(agentid)
    return res.status(200).json({message:"Agent Deleted"})
  } catch (error) {
    res.status(500).json({message:`error occured at delete  ${error}`})
  }
}

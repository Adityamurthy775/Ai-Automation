import { chartGraph } from "../utlis/chatGraph.js"
import { HumanMessage, SystemMessage } from "@langchain/core/messages"
import { isValidObjectId } from "mongoose"
import { AgentModel } from "../module/AgentModel.js"
import {createAgentGraph} from '../utlis/AgentGraph.js'
export const chart=async(req,res)=>{
  try {
    const { prompt, agentId } = req.body
    if (typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({ message: "Message is required" })
    }
    if (typeof agentId !== "string" || !isValidObjectId(agentId)) {
      return res.status(400).json({ message: "Select an agent before sending a message" })
    }
    const agent = await AgentModel.findOne({
      _id: agentId,
      userid: req.user._id
    }).select("instructions knowledgeBase")
    if (!agent) {
      return res.status(404).json({ message: "Selected agent not found" })
    }
    const thread_id = `${req.user._id}:${agent._id}`
    const data=await chartGraph.invoke({
      messages:[
        new SystemMessage({
          id: `agent-${agent._id}`,
          content: `Follow these instructions:\n${agent.instructions}\n\nUse this knowledge base when relevant:\n${agent.knowledgeBase}`
        }),
        new HumanMessage(prompt.trim())
      ]},
      {
        configurable: { thread_id }
    }
  )
  const lastMessage=data.messages[data.messages.length-1].content
  return res.status(200).json({
    message:"Result",
    aiResponse:lastMessage
  })
  } catch (error) {
    console.error("Chat request failed:", error)
    return res.status(500).json({
      message: "Unable to get a response"
    })
  }
}


export const agentChart=async(req,res)=>{
  try {
    const { prompt, agent } = req.body
    if (typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({ message: "Message is required" })
    }
  if (typeof agent !== "string" || !agent.trim()) {
      return res.status(400).json({ message: "Select an agent before sending a message" })
    }
  const existingAgent=await AgentModel.findOne({
    name: agent.trim(),
    userid: req.user._id
  })
    if(!existingAgent){
    return res.status(404).json({
        message:"agent not found"
      })
    }
  const thread_id = `${req.user._id}:${existingAgent._id}`
  const graph=await createAgentGraph(existingAgent)
    const result=await graph.invoke({
    messages:[new HumanMessage(prompt.trim())]
  },
      {
        configurable: { thread_id },recursionLimit:5
    }
  )
  const lastMessage=result.messages[result.messages.length-1].content
  return res.status(200).json({
    message:"Result",
    aiResponse:lastMessage
  })
  } catch (error) {
    console.error("Chat request failed:", error)
    return res.status(500).json({
      message: "Unable to get a response"
    })
  }
}

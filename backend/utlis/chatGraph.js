import {ChatCohere} from "@langchain/cohere"
import { MessagesAnnotation, StateGraph } from "@langchain/langgraph"
import { MongoDBSaver } from "@langchain/langgraph-checkpoint-mongodb";
import { MongoClient } from "mongodb";
import {config} from 'dotenv'
config()
const llm= new ChatCohere({
  model:"command-a-03-2025",
  temperature:0.7,
  maxTokens:700,
  maxRetries:2
})


/*

message annotation
message:{
usermessage:"",
Aimessage:"",
ToolMessage:""
}
*/

const client = new MongoClient(process.env.MONGO_URI);
const checkpointer = new MongoDBSaver({ client, dbName: "langgraph" });


const chartNode=async(state)=>{
  const recentMessages=state.messages.slice(-4)
  const response=await llm.invoke(recentMessages)

  return {
    messages:[response]
  }
}


const workflow=new StateGraph(MessagesAnnotation)
.addNode("chartNode",chartNode)
.addEdge("__start__","chartNode")
.addEdge("chartNode","__end__")

export  const chartGraph=workflow.compile({checkpointer})



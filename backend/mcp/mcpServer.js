import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";
import { TavilySearch } from "@langchain/tavily";
import { config } from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.env") });

  const server = new McpServer({
    name: "automate-ai-mcp-server",
    version: "1.0.0",
  });

  const tavilySearch = new TavilySearch({
  maxResults: 5,
  topic: "general",
  tavilyApiKey:process.env.TAVILY_API_KEY

});

server.registerTool(
  "WebSerachTool",
  {
    description:"Search the web for the current information ",
    inputSchema:z.object(
      {
        query:z.string()
      }
    )
  },
  async({query})=>{
    try {
      const result=await tavilySearch.invoke({query})
      return{
        content:[
          {
            type:"text",
            text:JSON.stringify(result)
          }
        ]
      }
    } catch (error) {
      console.error(error)
            return{
        content:[
          {
            type:"text",
            text:"web search failed"
          }
        ]
      }
    }
  }
)

  const main=async()=>{
    const transport=new StdioServerTransport()
    await server.connect(transport)
    console.error("mcp server started")
  }

  main().catch((error)=>{
    console.error("mcp server errror",error)
    process.exit(1)
  })


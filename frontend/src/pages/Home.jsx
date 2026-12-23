import React, { useState } from 'react'
import { ArrowUp, Bot, Check, ChevronDown, ImagePlus, LogOut, Plus, Settings2, UserRound, Workflow } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '@/features/auth'
import { setUserData } from '../../redux/user'
import { setSelectedAgnet } from '../../redux/agentSlice'
import { agentChat } from '@/features/chat'
function Home() {
  const [logoutloading, setlogoutloading] = useState(false)
  const { UserData } = useSelector(state => state.user)
  const { agents, selectedAgent, agentloading } = useSelector(state => state.agent)
  const selectedAgentData = agents?.find(agent => agent.name === selectedAgent)
  const [messages, Setmessages] = useState([]) //{role:"user/ai",text:""}
  const [message, Setmessage] = useState("")
  const [isSending, setIsSending] = useState(false)
  const dispatch = useDispatch()
  const handelLogout = async () => {
    setlogoutloading(true)
    await logout()
    dispatch(setUserData(null))
    setlogoutloading(false)
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    const prompt = message.trim()
    if (!prompt || isSending) return

    if (!selectedAgentData) {
     Setmessages(prev => [...prev, {
       role: "assistant",
       content: "Select an agent before sending a message."
     }])
     return
    }
    Setmessages(prev => [...prev, { role: "user", content: prompt }])
    Setmessage("")
    setIsSending(true)
    try {
      const response = await agentChat(prompt, selectedAgentData.name)
      Setmessages(prev => [...prev, {
        role: "assistant",
        content: response.aiResponse || "No response received."
      }])
    } catch (error) {
      Setmessages(prev => [...prev, {
        role: "assistant",
        content: error.response?.data?.message || "Unable to get a response."
      }])
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className='flex min-h-screen flex-col bg-black text-white'>
      <div className='flex  bg-indigo-700 items-center justify-between'>
        <header className='w-full p-4 text-white ml-5'>
          <div className='flex items-center gap-2'>
            <Workflow className='size-9  rounded-lg bg-white text-black ' />
            <a href='/home'>Ai Automation</a>
          </div>
        </header>
        <div className='mr-5' >
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button className={'size-9 hover:bg-zinc-400 hover:text-white'} />}>
              <Workflow size={17} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-max  bg-gray-900 text-white'>
              <DropdownMenuGroup >
                <DropdownMenuLabel ><Link className='flex items-center gap-2.5 py-2.5 hover:bg-cyan-100 rounded-lg hover:text-black text-white hover:font-semibold' to={'/agent'}><Bot /> MyAgents</Link></DropdownMenuLabel>
                <DropdownMenuSeparator className="scale-y-50 opacity-50" />
                <DropdownMenuLabel ><Link className='flex items-center gap-2.5 py-2.5 hover:bg-cyan-100 rounded-lg hover:text-black text-white hover:font-semibold' to={'/agent/new'}><Plus />Create New Agent</Link></DropdownMenuLabel>
                <DropdownMenuSeparator className="scale-y-50 opacity-50" />
                <DropdownMenuLabel ><Link className='flex items-center gap-2.5 py-2.5 hover:bg-cyan-100 rounded-lg hover:text-black text-white hover:font-semibold' to={'/integration'}><Settings2 />Integration</Link></DropdownMenuLabel>
              </DropdownMenuGroup>


            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button size="icon-lg" className="overflow-hidden rounded-full p-0 hover:bg-zinc-400" />}>
              {UserData?.profilepicture
                ? <img src={UserData.profilepicture} alt="Profile picture" referrerPolicy="no-referrer" className="block size-full rounded-full object-cover" />
                : <UserRound size={17} />}
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-max bg-gray-900  text-white'>
              <div className='flex items-center gap-3 px-3 py-3'>
                <div className='min-w-0 flex-1'>
                  <p>{UserData?.name || "user"}</p>
                  <p>{UserData?.email || "email"}</p>
                </div>
              </div>
              <DropdownMenuSeparator className="scale-y-50 opacity-50" />
              <DropdownMenuGroup >
                <DropdownMenuLabel onClick={(e) => { e.preventDefault(); handelLogout() }} className='flex items-center gap-2.5 py-2.5  rounded-lg hover:text-black text-red-600 hover:font-semibold hover:bg-red-300'>{logoutloading ? "Logging Out" : <> <LogOut />Logout</>}</DropdownMenuLabel>
                <DropdownMenuSeparator className="scale-y-50 opacity-50" />
              </DropdownMenuGroup>


            </DropdownMenuContent>
          </DropdownMenu>
        </div>

      </div>
      <main className='flex min-h-0 flex-1 flex-col'>
        <section className='flex min-h-0 flex-1 flex-col'>
          <div className='min-h-0 flex-1 overflow-y-auto'>
            <div className='mx-auto flex min-h-full w-full max-w-3xl flex-col gap-5 px-4 py-8'>
              {
                messages.length === 0 && (
                  <div className='flex flex-1 flex-col items-center justify-center pb-8'>
                    <div className='mb-6 '><Workflow size={64} className='bg-white text-black rounded-2xl' /></div>
                    <p className='text-white text-4xl font-semibold tracking-tight font-mono mb-7'>Hi,{UserData?.name || "User"}</p>
                    <p className='text-white/50 text-xl'>Ask questions,automate tasks or upload an image to prepare an instagram post</p>
                  </div>
                )
              }
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  {
                    message.role === "assistant" && (
                      <div className='mr-3 mt-1 grid size-8 shrink-0 place-items-center rounded-lg bg-white text-black'>
                        <Workflow size={15} />
                      </div>
                    )
                  }
                  <div className={`max-w-[90%] break-words px-4 text-sm leading-7 ${message.role === "user" ? "rounded-2xl rounded-br-md text-black bg-white" : "text-black rounded-2xl rounded-br-md text-center bg-white "}`}>
                    <p className='whitespace-pre-wrap'>{message.content}</p>
                  </div>
                </div>
              ))}

            </div>
          </div>

            <div className='z-20 w-full shrink-0 px-3 pb-3 pt-2'>
              <form onSubmit={handleSubmit} className='mx-auto w-full max-w-3xl rounded-2xl border border-white/15 bg-zinc-900/80 p-3 shadow-lg transition-colors focus-within:border-indigo-400/70 focus-within:ring-2 focus-within:ring-indigo-400/30 focus-within:shadow mb-10'>
                <Textarea
                value={message}
                onChange={(e)=>Setmessage(e.target.value)}
                  aria-label="Message"
                  placeholder="Ask anything..."
                  rows={2}
                  className="max-h-40 min-h-24 resize-none border-0 bg-transparent px-3 py-2 text-sm text-white shadow-none placeholder:text-zinc-500 focus-visible:border-0 focus-visible:ring-0"
                />
                <div className='flex items-center justify-between gap-3 pt-2'>
                  <div className='flex min-w-0 items-center gap-2'>
                    <button type="button" className='size-8 rounded-lg text-zinc-300 hover:bg-white/10 hover:text-white'><ImagePlus/></button>
                    <DropdownMenu>
                      <DropdownMenuTrigger render={<button type="button" className='h-8 max-w-48 gap-2 flex items-center rounded-xl border border-white/10 bg-white/[0.05] px-2.5 text-xs text-zinc-300 hover:bg-white/10 hover:text-white' />}>
                        <Bot/> <span>{selectedAgent||"Agent not selected"}</span>
                        <ChevronDown/>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align='start'
                        side='top'
                        className='mb-2 w-60 rounded-2xl border border-white/10 bg-zinc-900 p-1.5 text-zinc-100 shadow-2xl shadow-black/50'
                      >
                        {agentloading ? (
                          <DropdownMenuItem disabled className='px-3 py-2 text-zinc-400'>
                            Loading agents...
                          </DropdownMenuItem>
                        ) : agents?.length ? (
                          agents.map((agent) => (
                            <DropdownMenuItem
                              key={agent._id}
                              onClick={() => dispatch(setSelectedAgnet(agent.name))}
                              className='cursor-pointer gap-2 rounded-xl px-3 py-2 text-zinc-100 hover:bg-white/10 hover:text-white'
                            >
                              <Bot />
                              <span>{agent.name}</span>
                              {selectedAgent === agent.name && <Check className='ml-auto text-violet-300' />}
                            </DropdownMenuItem>
                          ))
                        ) : (
                          <DropdownMenuItem disabled className='px-3 py-2 text-zinc-400'>
                            No agents found
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator className='bg-white/10' />
                        <DropdownMenuItem className='rounded-xl px-3 py-2 text-zinc-100 hover:bg-white/10 hover:text-white data-[highlighted]:bg-white/10 data-[highlighted]:text-white'>
                          <Link to='/agent/new' className='flex w-full items-center gap-2'>
                            <Plus size={18} />
                            Create New Agent
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className='flex items-center gap-2'>
                    <button disabled={isSending || !message.trim()} type='submit' className='shrink-0 rounded-2xl bg-white p-2 text-black hover:cursor-pointer disabled:bg-white/10 disabled:text-zinc-500'>
                      <ArrowUp size={20}/>
                    </button>
                  </div>
                </div>
              </form>
          </div>
        </section>
      </main>
    </div>

  )
}

export default Home

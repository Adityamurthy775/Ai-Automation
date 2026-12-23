import { deleteAgent, getAllAgents } from '@/features/agent'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Workflow, ArrowLeft, Bot, Plus, Search, RefreshCcw, Trash } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { setAgent, setDelete, setSelectedAgnet } from '../../redux/agentSlice'
function Agents() {

  const [search, setSearch] = useState("")
  const [error, setError] = useState("")

  const dispatch = useDispatch()
  const { agents } = useSelector(state => state.agent)
  const [loading, setLoading] = useState(true)
  const filteredAgents = agents.filter((agent) => {
    const query = search.trim().toLowerCase()
    return (
      agent?.name?.toLowerCase().includes(query) ||
      agent?.instructions?.toLowerCase().includes(query)
    )
  })

  useEffect(() => {
    let cancelled = false
    const fetchAgents = async () => {
      try {
        const data = await getAllAgents()
        if (!cancelled) dispatch(setAgent(data))
      } catch (error) {
        if (!cancelled) setError(error?.response?.data?.message || error?.message || "Unable to load agents")
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchAgents()
    return () => {
      cancelled = true
    }
  }, [dispatch])
  const handelDelete = async (id) => {
    try {
      setError("")
      await deleteAgent(id)
      dispatch(setDelete(id))
    } catch (error) {
      setError(error?.response?.data?.message || error?.message || "Unable to delete agent")
    }
  }
  return (
    <div className='min-h-screen bg-black text-white'>
      <div className='flex items-center justify-between bg-indigo-700'>
        <header className='ml-5 p-4 text-white'>
          <div className='flex items-center gap-2'>
            <Link to={'/home'} className='flex items-center gap-2'>
              <span>
                <Workflow className='size-9 rounded-lg bg-white text-black' />
              </span>
              <span>Automate Ai</span>
            </Link>
          </div>
        </header>
        <Link
          to={'/home'}
          className='mr-5 flex items-center gap-2 rounded-3xl border-2 px-4 py-2'
        >
          <ArrowLeft size={19} />
          <span>Back to Chart</span>
        </Link>
      </div>
      <main>
        <div className='flex items-center justify-between gap-6 px-6 py-12 sm:px-10 lg:px-20'>
          <div className='flex flex-col gap-3'>
            <div className='flex gap-3 items-center'><Bot className='bg-white text-black  size-10  rounded-2xl ' /> Agent WorkSpace</div>
            <h1 className='text-4xl font-sans font-semibold'>My Agents</h1>
            <p className='text-white/70 '>Manage Your AI Agents and choose one to get started</p>
          </div>
          <Link to={'/agent/new'} className='flex shrink-0 items-center gap-2 whitespace-nowrap rounded-3xl bg-white p-4 text-black shadow-xl shadow-emerald-400 hover:-translate-y-1'>
            <Plus /><span>Create agent</span>
          </Link>
        </div>
        <div className='mt-9 flex flex-col justify-between gap-4 px-6 sm:flex-row sm:items-center sm:px-10 lg:px-20'>

          <div className='flex w-max items-center gap-3 rounded-3xl border-2 px-4 sm:w-80 sm:flex-none'>
            <Search className='shrink-0' />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder='search Agents'
              className='h-12 w-max  bg-transparent outline-none' />

          </div>
          <h2 className='shrink-0 text-sm font-semibold'>Available Agents ({filteredAgents.length})</h2>
        </div>
        {error && <p role='alert' className='px-6 pt-4 text-red-400 sm:px-10 lg:px-20'>{error}</p>}
        {loading ?
          (
            <div className='flex min-h-64 flex-col items-center justify-center gap-3'>
              <RefreshCcw size={22} className='animate-spin text-white' />
              <p className='text-sm'>Loading your Agenst</p>
            </div>

          ) : filteredAgents.length ?
            (
              <div className='mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                {filteredAgents.map((agent) => {
                  const agentid = agent?._id
                  return (
                    <div key={agentid} className='flex min-h-64 flex-col rounded-3xl p-5 hover:border-white bg-white ml-10'>
                      <div className='flex items-center justify-between gap-3'>
                        <div className='inline-flex items-center justify-center rounded-3xl bg-black p-3'>
                          <Bot className='size-7 text-white' />
                        </div>
                        <button onClick={() => handelDelete(agent?._id)} className='inline-flex text-white bg-black items-center justify-center rounded-full p-3 hover:bg-red-600'>
                          <Trash className='size-7' />
                        </button>
                      </div>
                      <div className='flex flex-col gap-4 mt-6'>
                        <h2 className='text-black font-sans font-semibold text-sm' >AgentName:<span className='text-green-700'>{agent?.name}</span></h2>
                        <p className='text-black font-sans font-semibold text-sm'>Instrctions: <span className='text-green-700'>{agent.instructions || "No instructions are provided"}</span></p>

                      </div>
                      <div className='text-black mt-4 flex items-center justify-center'>
                        <button onClick={()=>dispatch(setSelectedAgnet(agent?.name))} className='border-2 border-black py-3 px-5 rounded-3xl bg-indigo-300'>
                          <Link to={'/home'}>
                            <span>Use Agent</span>
                          </Link>
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>


            ) :
            (
              <div className='mt-6 m-10 flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed bg-white/25 border-white/25 px-5 text-center'>
                <div className='grid size-12 place-items-center rounded-xl bg-white text-zinc-900'>

                  <Bot size={23} />

                </div>
                <h1>{search ? "No Agent Found" : "No Agent Yet"}</h1>
                <p>{search ? "Try searching with another name or keyword" : "Create your first ai agent to get started"}</p>
              </div>


            )}
      </main>
    </div>
  )
}

export default Agents

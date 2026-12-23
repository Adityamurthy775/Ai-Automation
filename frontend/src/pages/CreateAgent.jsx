import { useState } from 'react'
import { ArrowLeft, Bot, Check, Plus, Workflow } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Textarea } from '@/components/ui/textarea'
import { motion, spring } from 'motion/react'
import { createAgent } from '@/features/agent'
function CreateAgent() {
  const [name, setName] = useState("")
  const [instructions, setInstructions] = useState("")
  const [knowledgeBase, setKnowledgeBase] = useState("")
  const [tools, setTools] = useState([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const toogletool = (tool) => {
    setTools((prevTools) => {
      if (prevTools?.includes(tool)) {
        return prevTools.filter((selectedTool) => selectedTool !== tool)
      }
      else {
        return [...prevTools, tool]
      }
    })
  }
  const avaliableTools = [
    {
      id: "web.search",
      name: "Web search",
      description: "Search the web"
    },
    {
      id: "web.open",
      name: "Open webpages",
      description: "Read content from a webpage"
    },
    {
      id: "knowledge.search",
      name: "Knowledge search",
      description: "Search the agent's knowledge base"
    },
    {
      id: "code.execute",
      name: "Code execution",
      description: "Run code to help with tasks"
    }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      await createAgent({ name, knowledgeBase, instructions, tools })
      navigate('/agent')
    } catch (error) {
      setError(error.response?.data?.message || "Unable to create the agent")
      console.log(error)
    } finally {
      setLoading(false)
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

      <main className='flex min-h-[calc(100vh-73px)] items-center justify-center px-4 py-10'>
        <div className='w-full max-w-md font-sans'>
          <div className='mb-7 flex flex-col gap-2.5'>
            <Bot className='size-13 rounded-4xl bg-white text-black' />
            <h1 className='text-2xl font-semibold text-white'>Create An Agent</h1>
            <p className='text-zinc-400'>Configure your Ai Agent and define what it can do</p>
          </div>

          <form onSubmit={handleSubmit} className='w-full rounded-3xl border-2 p-5 sm:p-7 '>
            <div className='mb-10'>
              <label className='mb-2 block text-xs font-medium text-zinc-200'>AgentName</label>
              <input placeholder='Agent Name' maxLength={100} required onChange={(e) => setName(e.target.value)} value={name}
                type='text'
                className='w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-white outline-none focus:border-indigo-700'
              />
            </div>
            <div className='mb-10'>
              <label className='mb-2 block text-xs font-medium text-zinc-200'>Instructions</label>
              <input placeholder='Instructions' maxLength={100} required onChange={(e) => setInstructions(e.target.value)} value={instructions}
                type='text'
                className='w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-white outline-none focus:border-indigo-700'
              />
            </div>
            <div className='mb-10'>
              <label className='mb-2 block text-xs font-medium text-zinc-200'>KnowlegeBase</label>
              <Textarea required onChange={(e) => setKnowledgeBase(e.target.value)} value={knowledgeBase} />
            </div>
            <section>
              <div>
                <h1 className='text-xs font-medium'>Tools</h1>
                <p className='text-xs font-medium'>Select the capabilites avaliable to your agent </p>
              </div>
              <div>
                {avaliableTools.map((tool, index) => {
                  const selected = tools?.includes(tool.id)
                  return (
                    <button
                      key={`${tool.id}-${index}`}
                      type='button'
                      aria-pressed={selected}
                      onClick={() => toogletool(tool.id)}
                      className={`flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition shadow-[0_0_12px_rgba(255,255,255,0.12)] hover:shadow-[0_0_18px_rgba(255,255,255,0.3)] ${index !== 0 ? 'border-t border-white/[0.08]' : ''} ${selected ? 'bg-white/[0.09]' : 'bg-white/[0.02] hover:bg-white/[0.05]'}`}
                    >
                      <span>
                        <span className='block text-sm font-medium text-white'>{tool.name}</span>
                        <span className='mt-1 block text-xs text-zinc-400'>{tool.description}</span>
                      </span>
                      <span className={`flex size-5 shrink-0 items-center justify-center rounded-full border text-xs ${selected ? 'border-indigo-400 bg-indigo-500 text-white' : 'border-zinc-600 text-transparent'}`}>
                        <Check />
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>
            {error && (
              <p role='alert' className='text-xs text-red-400 bg-red-200 border-red-100 px-4 py-2'>
                {error}
              </p>
            )}

            <div className='flex justify-between px-4 py-2 gap-3 mt-5'>
              <motion.button onClick={() => navigate('/home')} type='button' className='rounded-xl text-xs hover:bg-red-500 border-2 px-7 py-4 hover:text-black shadow-md shadow-red-500 hover:shadow-lg hover:shadow-white/40'
                whileHover={{
                  scale: 0.9
                }}
                whileTap={{
                  scale: 0.9,
                  y: 3
                }}
                transition={{
                  type: spring,
                  stiffness: 400,
                  damping: 100
                }}

              >
                Cancel
              </motion.button>

              <motion.button disabled={loading} type='submit' className='rounded-xl text-xs hover:bg-green-500 border-2 px-7 py-4 hover:text-black shadow-md shadow-green-500 hover:shadow-lg hover:shadow-white/40 disabled:cursor-not-allowed disabled:opacity-60'
                whileHover={{
                  scale: 0.9
                }}
                whileTap={{
                  scale: 0.9,
                  y: 3
                }}
                transition={{
                  type: spring,
                  stiffness: 400,
                  damping: 100
                }}

              >
                {loading ? "Creating..." : <span className='flex items-center justify-center gap-2'><Plus aria-hidden='true' className='size-4' />Create Agent</span>}

              </motion.button>

            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

export default CreateAgent

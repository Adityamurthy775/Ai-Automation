import React from 'react'
import { createBrowserRouter,RouterProvider,Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/user.js'
import { useSelector } from 'react-redux'
import Home from './pages/Home'
import Login from './pages/login'
import LandingPage from './pages/LandingPage.jsx'
import CreateAgent from './pages/CreateAgent.jsx'
import Integration from './pages/Integration.jsx'
import Agents from './pages/Agents.jsx'
import {me} from './features/auth.js'
import { setAgent,setagentloading,setSelectedAgnet } from '../redux/agentSlice.js'
import { getAllAgents } from './features/agent.js'
function App() {
  const dispatch = useDispatch()
  const [authLoading, setAuthLoading] = useState(true)
  const { UserData } = useSelector(state => state.user)

  useEffect(() => {
    const initialize = async () => {
      try {
        const user = await me()
        if (user) dispatch(setUserData(user))
      } catch (error) {
        console.error("Unable to restore session:", error)
      } finally {
        setAuthLoading(false)
      }
    }
    initialize()
  }, [dispatch])

  useEffect(() => {
    if (!UserData) {
      dispatch(setAgent([]))
      dispatch(setSelectedAgnet(""))
      return
    }

    let cancelled = false
    const fetchAgents = async () => {
      dispatch(setagentloading(true))
      try {
        const agents = await getAllAgents()
        if (!cancelled) dispatch(setAgent(agents))
      } catch (error) {
        console.error("Unable to load agents:", error)
      } finally {
        if (!cancelled) dispatch(setagentloading(false))
      }
    }
    fetchAgents()
    return () => {
      cancelled = true
    }
  }, [dispatch, UserData])

  const loadingPage = <div className="flex min-h-screen items-center justify-center bg-black text-white" role="status">Loading...</div>
  const routeobj = createBrowserRouter([
    {
      path:"/",
      element:authLoading ? loadingPage : UserData ? <Navigate to="/home" replace /> : <LandingPage/>
    },
    {
      path:'/home',
      element:authLoading ? loadingPage : UserData ? <Home /> : <Navigate to="/login" replace />
    },
    {
      path:"/login",
      element:authLoading ? loadingPage : UserData ? <Navigate to="/home" replace /> : <Login/>
    },
    {
      path:"/agent/new",
      element:authLoading ? loadingPage : UserData ? <CreateAgent/> : <Navigate to="/login" replace />
    },
    {
      path:"/integration",
      element:authLoading ? loadingPage : UserData ? <Integration/> : <Navigate to="/login" replace />
    },
    {
      path:"/agent",
      element:authLoading ? loadingPage : UserData ? <Agents/> : <Navigate to="/login" replace />
    }
  ])
  return <RouterProvider router={routeobj}/>
}

export default App

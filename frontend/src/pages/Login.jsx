import { Workflow } from 'lucide-react'
import React from 'react'
import { ImGoogle } from "react-icons/im";
import { GoogleIcon } from '@/components/icons/flat-color-icons-google';
import {motion, spring} from 'motion/react'
import { signInWithPopup } from 'firebase/auth';
import { auth, google_provider } from '@/firebase';
import { login } from '@/features/auth';
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../../redux/user.js';
function Login() {
  const dispatch=useDispatch()
  const handlegoogellogin=async()=>{
    try {
     const result=await  signInWithPopup(auth,google_provider)
      const token=await result.user.getIdToken()
      const data=await login(token)
     dispatch(setUserData(data.payload))
    } catch (error) {
      console.log(error)
    }
  }

  return (

      <div className='min-h-screen bg-black text-white flex flex-col items-center justify-center'>
        <div className='flex flex-col items-center rounded-2xl border border-white p-10'>
          <div className='rounded-xl bg-white p-4 text-red-400'>
            <Workflow size={26}/>
          </div>
          <div className='mt-4'>
            <p>Automate AI</p>
          </div>
          <div className='mt-5'>

            <motion.button className='items-center justify-center' onClick={()=>handlegoogellogin()}
            whileHover={{
              scale:1.09
            }}
            whileTap={{
              scale:0.9,
              y:3
            }}
            transition={{
              type:spring,
              stiffness:400,
              damping:90
            }}
            style={{
              color:'black',
              cursor: "pointer",
              fontFamily:"sans-serif",
              fontSize:"16px",
              display:"flex",
              gap:"6px",
              background:"white",
              borderRadius:"16px",
              padding:"10px",
            }}>
              <GoogleIcon className=' text-red-800 rounded-2xl size-7'/>
              Sign Up With Google

            </motion.button>
          </div>
        </div>
      </div>
  )
}

export default Login

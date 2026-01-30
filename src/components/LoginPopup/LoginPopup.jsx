import React, {useState} from 'react'
import { assets } from '../../assets/assets'

const LoginPopup = ({setShowLogin}) => {

    const [currState, setCurrState] = useState("Sign Up")

  return (
    <div className='login-popup absolute z-1 w-full h-full bg-[#00000090] grid'>
      <form className='login-popup-container place-self-center w-[max(23vw, 330px)] text-grey-800 bg-white flex flex-col gap-6.25 py-6.25 px-7.5 rounded-lg text-[14px] animate-[fadeIn_0.5s_ease-in-out_forwards]'>
        <div className="login-popup-title flex justify-between items-center text-black">
            <h2 className='text-xl font-medium'>{currState}</h2>
            <img 
            onClick={()=>
                setShowLogin(false)
            }
            className='cursor-pointer w-4'
            src={assets.cross_icon} alt="" />
        </div>
        <div className="login-popup-input flex flex-col gap-5 ">
            {currState==="Login"?<></>: <input className="outline-none border-2 border-gray-400 p-2.5 rounded-sm" type="text" placeholder='Your name' required />}
            <input className="outline-none border-2 border-gray-400 p-2.5 rounded-sm" type="email" placeholder='Your email' required />
            <input className="outline-none border-2 border-gray-400 p-2.5 rounded-sm" type="password" placeholder='Password' required />
        </div>
        <button className='p-2.5 rounded-sm text-white bg-[tomato] text-[15px] cursor-pointer'>{currState==="Sign Up"?"Create account": "Login"}</button>
        <div className="login-popup-condition flex items-start gap-2 -mt-3.75">
            <input className='mt-1.25' type="checkbox" required />
            <p>By continuing, i agree to the terms of use & privacy policy.</p>
            <p></p>
        </div>
        {currState==="Login"
        ?<p>Create a new account? <span className='text-[tomato] font-medium cursor-pointer' onClick={()=>{
            setCurrState("Sign Up")
        }}>Click here</span></p>
        :<p>Already have an account? <span className='text-[tomato] font-medium cursor-pointer' onClick={()=>{
            setCurrState("Login")
        }}>Login here</span></p>
        }
      </form>
    </div>
  )
}

export default LoginPopup

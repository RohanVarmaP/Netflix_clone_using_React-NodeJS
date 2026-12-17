import React from 'react'
import {useNavigate} from 'react-router'
import background_banner from '../assets/background_banner.jpg'

const SignUpPage = () => {
    const [username,setUsername]=React.useState<string>('')
    const [email,setEmail]=React.useState<string>('')
    const [password,setPassword]=React.useState<string>('')
    const navigate=useNavigate();
  return (
    <div className='min-h-screen bg-cover bg-center bg-no-repeat md:px-8 py-5' style={{backgroundImage: `url(${background_banner}), linear-gradient(to bottom, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8))`}}>
      <div className="max-w-150 w-full bg-black bg-opacity-75 rounded px-8 py-14 mx-auto mt-8">
        <h1 className="text-3xl font-medium text-white mb-7">Sign Up</h1>
        <form className="flex flex-col space-y-4">
            <input type="text" 
            placeholder="johndoe007" 
            value={username} 
            onChange={(e)=>setUsername(e.target.value)} className="w-full h-[50px] bg-[#333] text-white rounded px-5 text-base" />
            <input type="email" 
            placeholder="johndoe007@gmail.com" 
            value={email} 
            onChange={(e)=>setEmail(e.target.value)} className="w-full h-[50px] bg-[#333] text-white rounded px-5 text-base" />
            <input type="password" 
            placeholder="Enter your Password" 
            value={password} 
            onChange={(e)=>setPassword(e.target.value)} className="w-full h-[50px] bg-[#333] text-white rounded px-5 text-base" />
            <button type="submit" className="w-full bg-[#e50914] text-white py-2 rounded text-base hover:opacity-90 cursor-pointer">Sign Up</button>
        </form>
        <div className="my-10 text-[#737373] text-sm">
            <p>Have a Account? <span onClick={()=>navigate('/signin')} className='text-white font-medium cursor-pointer ml-2 hover:underline'>Sign In Now</span></p>
        </div>
      </div>
    </div>
  )
}

export default SignUpPage

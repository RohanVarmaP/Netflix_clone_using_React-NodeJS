import React from 'react'
import background_banner from '../assets/background_banner.jpg'
import { useNavigate } from 'react-router';
import {useAuthStore} from '../store/authStore';
import { toast } from 'react-hot-toast';

const SignInPage = () => {
    const navigate=useNavigate();
    const [username,setUsername]=React.useState<string>('')
    const [password,setPassword]=React.useState<string>('')
    const {login, isLoading, error}=useAuthStore();

    const handleSubmit=async(e:React.FormEvent<HTMLFormElement>)=>{
      e.preventDefault();
      try {
        const result = await login(username,password);
        if (result) {
          toast.success(result.message);
          navigate("/")
        }
      } catch (error) {
        console.log(error);
      }
    }
  return (
    <div className='min-h-screen bg-cover bg-center bg-no-repeat md:px-8 py-5' style={{backgroundImage: `url(${background_banner}), linear-gradient(to bottom, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8))`}}>
      <div className="max-w-150 w-full bg-black bg-opacity-75 rounded px-8 py-14 mx-auto mt-8">
        <h1 className="text-3xl font-medium text-white mb-7">Sign In</h1>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            <input type="text" 
            placeholder="username" 
            value={username} 
            onChange={(e)=>setUsername(e.target.value)} className="w-full h-[50px] bg-[#333] text-white rounded px-5 text-base" />
            <input type="password" 
            placeholder="password" 
            value={password} 
            onChange={(e)=>setPassword(e.target.value)} className="w-full h-[50px] bg-[#333] text-white rounded px-5 text-base" />
            {error&&<p className='text-red-500'>{error}</p>}
            <button disabled={isLoading} type="submit" className="w-full bg-[#e50914] text-white py-2 rounded text-base hover:opacity-90 cursor-pointer">Sign In</button>
        </form>
        <div className="my-10 text-[#737373] text-sm">
            <p>New to Netflix? <span onClick={()=>navigate('/signup')} className='text-white font-medium cursor-pointer ml-2 hover:underline'>Sign Up Now</span></p>
        </div>
      </div>
    </div>
  )
}

export default SignInPage

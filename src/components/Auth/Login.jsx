import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const submitHandler = (e)=>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail("")
        setPassword("")
    }


  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-0 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-10 shadow-2xl max-w-md w-full'>
            <h1 className='text-4xl font-bold text-center mb-2 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent'>EMS</h1>
            <p className='text-center text-gray-400 text-sm mb-8'>Employee Management System</p>
            <form 
            onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='flex flex-col items-center justify-center'
            >
                <input 
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }}
                required 
                className='outline-none bg-slate-700 border-2 border-indigo-500 font-medium text-lg py-3 px-6 rounded-lg placeholder:text-gray-500 w-full focus:border-purple-400 transition-colors' type="email" placeholder='Enter your email' 
                />
                <input
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                }}
                required 
                className='outline-none bg-slate-700 border-2 border-indigo-500 font-medium text-lg py-3 px-6 rounded-lg mt-4 placeholder:text-gray-500 w-full focus:border-purple-400 transition-colors' type="password" placeholder='Enter password' />
                <button className='mt-8 text-white border-none outline-none hover:shadow-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 text-lg py-3 px-8 w-full rounded-lg placeholder:text-white hover:from-indigo-700 hover:to-purple-700'>Log in</button>
            </form>
        </div>
    </div>
  )
}

export default Login
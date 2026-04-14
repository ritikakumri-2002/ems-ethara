import React, { useState } from 'react'
import { setLocalStorage } from '../../utils/localStorage'

const Header = (props) => {

  // const [username, setUsername] = useState('')

  // if(!data){
  //   setUsername('Admin')
  // }else{
  //   setUsername(data.firstName)
  // }

  const logOutUser = ()=>{
    localStorage.setItem('loggedInUser','')
    props.changeUser('')
    // window.location.reload()
  }

  
  return (
    <div className='flex items-end justify-between bg-gradient-to-r from-slate-800 to-slate-700 p-6 rounded-2xl shadow-lg'>
        <h1 className='text-2xl font-medium text-gray-300'>Hello <br /> <span className='text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent'>username 👋</span></h1>
        <button onClick={logOutUser} className='bg-red-600 hover:bg-red-700 text-base font-medium text-white px-6 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all'>Log Out</button>
    </div>
  )
}

export default Header
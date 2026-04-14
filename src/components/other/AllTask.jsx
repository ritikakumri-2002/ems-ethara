import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

   const [userData,setUserData] =  useContext(AuthContext)

   
  return (
    <div className='bg-slate-800 p-6 rounded-2xl mt-5 shadow-lg'>
        <div className='bg-gradient-to-r from-red-600 to-red-700 mb-3 py-3 px-6 flex justify-between rounded-lg shadow-md'>
            <h2 className='text-lg font-bold w-1/5'>Employee Name</h2>
            <h3 className='text-lg font-bold w-1/5'>New Task</h3>
            <h5 className='text-lg font-bold w-1/5'>Active Task</h5>
            <h5 className='text-lg font-bold w-1/5'>Completed</h5>
            <h5 className='text-lg font-bold w-1/5'>Failed</h5>
        </div>
        <div className=''>
        {userData.map(function(elem,idx){
            return <div key={idx} className='border-l-4 border-indigo-500 bg-slate-700 hover:bg-slate-650 mb-3 py-3 px-6 flex justify-between rounded-lg transition-colors shadow-md'>
            <h2 className='text-lg font-semibold w-1/5'>{elem.firstName}</h2>
            <h3 className='text-lg font-semibold w-1/5 text-blue-400'>{elem.taskCounts.newTask}</h3>
            <h5 className='text-lg font-semibold w-1/5 text-yellow-400'>{elem.taskCounts.active}</h5>
            <h5 className='text-lg font-semibold w-1/5 text-green-400'>{elem.taskCounts.completed}</h5>
            <h5 className='text-lg font-semibold w-1/5 text-red-400'>{elem.taskCounts.failed}</h5>
        </div>
        })}
        </div>
        
        
    </div>
  )
}

export default AllTask
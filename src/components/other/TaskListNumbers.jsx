import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5 screen'>
        
        <div className='rounded-2xl w-[45%] py-8 px-9 bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg hover:shadow-xl transition-shadow'>
            <h2 className='text-4xl font-bold'>{data.taskCounts.newTask}</h2>
            <h3 className='text-lg mt-2 font-semibold text-blue-100'>New Task</h3>
        </div>
        <div className='rounded-2xl w-[45%] py-8 px-9 bg-gradient-to-br from-green-500 to-green-600 shadow-lg hover:shadow-xl transition-shadow'>
            <h2 className='text-4xl font-bold'>{data.taskCounts.completed}</h2>
            <h3 className='text-lg mt-2 font-semibold text-green-100'>Completed Task</h3>
        </div>
        <div className='rounded-2xl w-[45%] py-8 px-9 bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg hover:shadow-xl transition-shadow'>
            <h2 className='text-4xl text-white font-bold'>{data.taskCounts.active}</h2>
            <h3 className='text-lg mt-2 text-white font-semibold'>Accepted Task</h3>
        </div>
        <div className='rounded-2xl w-[45%] py-8 px-9 bg-gradient-to-br from-red-500 to-red-600 shadow-lg hover:shadow-xl transition-shadow'>
            <h2 className='text-4xl font-bold'>{data.taskCounts.failed}</h2>
            <h3 className='text-lg mt-2 font-semibold text-red-100'>Failed Task</h3>
        </div>
    </div>
  )
}

export default TaskListNumbers
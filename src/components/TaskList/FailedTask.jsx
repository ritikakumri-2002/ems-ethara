import React from 'react'

const FailedTask = () => {
  return (
    <div className='flex-shrink-0 h-full w-[300px] p-6 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-700 text-xs px-3 py-1.5 rounded-full font-bold'>{data.category}</h3>
                <h4 className='text-xs text-red-100 font-semibold'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-4 text-2xl font-bold'>{data.taskTitle}</h2>
            <p className='text-sm mt-3 text-red-50 line-clamp-3'>
                {data.taskDescription}
            </p>
            <div className='mt-6'>
                <button className='w-full bg-red-700 hover:bg-red-800 rounded-lg font-semibold py-2 px-2 text-xs transition-colors'>Failed</button>
            </div>
        </div>
  )
}

export default FailedTask
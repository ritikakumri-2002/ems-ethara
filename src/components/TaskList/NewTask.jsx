import React from 'react'

const NewTask = ({data}) => {
    return (
        <div className='flex-shrink-0 h-full w-[300px] p-6 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 text-xs px-3 py-1.5 rounded-full font-bold'>{data.category}</h3>
                <h4 className='text-xs text-green-100 font-semibold'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-4 text-2xl font-bold'>{data.taskTitle}</h2>
            <p className='text-sm mt-3 text-green-50 line-clamp-3'>
                {data.taskDescription}
            </p>
            <div className='mt-6'>
                <button className='bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold py-2 px-3 text-xs w-full transition-colors'>Accept Task</button>
            </div>
        </div>
    )
}

export default NewTask
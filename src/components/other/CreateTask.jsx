import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')

    const [newTask, setNewTask] = useState({})

    const submitHandler = (e) => {
        e.preventDefault()

        setNewTask({ taskTitle, taskDescription, taskDate, category, active: false, newTask: true, failed: false, completed: false })

        const data = userData

        data.forEach(function (elem) {
            if (asignTo == elem.firstName) {
                elem.tasks.push(newTask)
                elem.taskCounts.newTask = elem.taskCounts.newTask + 1
            }
        })
        setUserData(data)
        console.log(data);

        setTaskTitle('')
        setCategory('')
        setAsignTo('')
        setTaskDate('')
        setTaskDescription('')

    }

    return (
        <div className='p-8 bg-slate-800 mt-5 rounded-2xl shadow-lg'>
            <form onSubmit={(e) => {
                submitHandler(e)
            }}
                className='flex flex-wrap w-full items-start justify-between'
            >
                <div className='w-1/2'>
                    <div>
                        <h3 className='text-sm text-indigo-300 mb-2 font-semibold'>Task Title</h3>
                        <input
                            value={taskTitle}
                            onChange={(e) => {
                                setTaskTitle(e.target.value)
                            }}
                            className='text-sm py-2 px-4 w-4/5 rounded-lg outline-none bg-slate-700 border-2 border-indigo-500 focus:border-purple-400 mb-4 transition-colors' type="text" placeholder='Make a UI design'
                        />
                    </div>
                    <div>
                        <h3 className='text-sm text-indigo-300 mb-2 font-semibold'>Date</h3>
                        <input
                            value={taskDate}
                            onChange={(e) => {
                                setTaskDate(e.target.value)
                            }}
                            className='text-sm py-2 px-4 w-4/5 rounded-lg outline-none bg-slate-700 border-2 border-indigo-500 focus:border-purple-400 mb-4 transition-colors' type="date" />
                    </div>
                    <div>
                        <h3 className='text-sm text-indigo-300 mb-2 font-semibold'>Asign to</h3>
                        <input
                            value={asignTo}
                            onChange={(e) => {
                                setAsignTo(e.target.value)
                            }}
                            className='text-sm py-2 px-4 w-4/5 rounded-lg outline-none bg-slate-700 border-2 border-indigo-500 focus:border-purple-400 mb-4 transition-colors' type="text" placeholder='employee name' />
                    </div>
                    <div>
                        <h3 className='text-sm text-indigo-300 mb-2 font-semibold'>Category</h3>
                        <input
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value)
                            }}
                            className='text-sm py-2 px-4 w-4/5 rounded-lg outline-none bg-slate-700 border-2 border-indigo-500 focus:border-purple-400 mb-4 transition-colors' type="text" placeholder='design, dev, etc' />
                    </div>
                </div>

                <div className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-sm text-indigo-300 mb-2 font-semibold'>Description</h3>
                    <textarea value={taskDescription}
                        onChange={(e) => {
                            setTaskDescription(e.target.value)
                        }} className='w-full h-44 text-sm py-3 px-4 rounded-lg outline-none bg-slate-700 border-2 border-indigo-500 focus:border-purple-400 transition-colors' name="" id=""></textarea>
                    <button className='bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 py-3 px-5 rounded-lg text-sm mt-4 w-full font-semibold shadow-lg hover:shadow-xl transition-all'>Create Task</button>
                </div>

            </form>
        </div>
    )
}

export default CreateTask
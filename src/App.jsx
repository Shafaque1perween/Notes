import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')


  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task]

    copyTask.push({ title, details })
    setTask(copyTask)


    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1)
    setTask(copyTask)


  }





  return (
    <div className='h-screen lg:flex bg-cyan-700 text-white '>

      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex items-start lg:w-1/2 p-10 gap-5 flex-col'>

        <h1 className='text-3xl font-bold'>Add notes</h1>

        <input className='px-5 font-medium py-2 w-full outline-none border-2'
          type="text"
          placeholder='enter notes heading'
          value={title}
          required
          onChange={(e) => {
            setTitle(e.target.value)

          }} />

        <textarea name="" id=""
          placeholder='write details'
          required
          className='border-2 outline-none font-medium px-5 py-2 h-40 w-full flex items-start flex-row'
          value={details}
          onChange={(e) => {
            setDetails(e.target.value)
          }}
        />

        <button className='bg-blue-900 active:bg-blue-200 px-5 py-2 font-medium outline-none rounded w-full'>
          add notes</button>



      </form>
      <div className='flex-wrap gap-5 lg:w-1/2 p-10 lg:border-l-2'>
        <h1 className='text-3xl font-bold'>Recent notes</h1>
        <div className='flex gap-5 flex-wrap mt-5 h-full w-full'>

          {task.map(function (elem, idx) {

            return <div key={idx} className='wrap-break-word flex-col flex items-start justify-between relative h-70 overflow-y-auto w-40  rounded-2xl text-black px-3 py-3 bg-amber-50'>
              <div>
                <h3 className='leading-tight text-xl font-bold m-5'>{elem.title}</h3>
                <p className=' flex-wrap m-4 leading-tight font-medium text-gray-500  '>{elem.details}</p>
              </div>
              <button onClick={() => {
                deleteNote(idx)
              }} className='w-full bg-red-400 cursor-pointer active:scale-95 text-white py-2 text-xs rounded-2xl font-bold'>Delete</button>
            </div>


          })}





        </div>
      </div>
    </div>
  )
}

export default App

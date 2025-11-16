import React, { useState } from 'react'

interface NameInputViewProps {
  quiz: any,
  onCancel: () => void,
  onSubmit: (name:string , quizData:any) => void
}

const NameInputView = ({quiz , onCancel , onSubmit} : NameInputViewProps) => {
  
  const [userName ,setUserName] = useState('')
  const [loading , setloading] = useState(false)


  const handleSubmit = async() =>{
    if(!userName.trim()) return

    setloading(true)

    try {
      const res = await fetch(`/api/quizzes/${quiz.id}`)

      const quizData = await res.json()

      onSubmit(userName.trim() , quizData)

    } catch (error) {
      console.log('error loading quiz' , error)
      alert('failed to load quiz')
    }finally{
      setloading(false)
    }
  }

  
  return (
    <div className='min-h-screen bg-white flex items-center justify-center bg-primary p-4'>
      <div className='bg-white shadow-2xl w-full max-w-md p-8'>
        <div className='text-center mb-8'>
          <div className='text-6xl mb-4'>{quiz?.icon}</div>
          <h2 className='text-primary text-3xl mt-4'>{quiz?.name}</h2>

          <p className='my-3 text-gray-600'> Enter Your Name to begin</p>

          <input className='w-full px-4 py-3 border-2 border-gray-300 rounded-2xl' type="text" value={userName} onChange={(e) => setUserName(e.target.value)} placeholder='Enter Your Name'/>
        
          <div className='flex items-center justify-center gap-3 mt-5'>
            <button className='btn-primary' disabled={loading} onClick={onCancel}>Cancel</button>
            <button className='btn-primary' disabled={!userName.trim() || loading} onClick={handleSubmit}>start Quiz</button>
          </div>
        
        </div>
      </div>
    </div>
  )
}

export default NameInputView

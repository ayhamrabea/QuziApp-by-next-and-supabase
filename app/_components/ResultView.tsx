import { Check, X } from 'lucide-react'
import React from 'react'

interface ResultViewProps {
  userName:string,
  score:number,
  passed:number,
  total:number,
  onBackHome: () => void,
  onViewDashboard: () => void
}

const ResultView = ({userName , score , passed , total , onBackHome , onViewDashboard} : ResultViewProps) => {
  
  const percentage = (score / total) *100
  
  return (
    <div className='min-h-screen bg-white flex items-center justify-center bg-primary p-4'>
      <div className='bg-white shadow-2xl w-full max-w-md p-8'>
      
      <div className='text-3xl font-bold text-gray-800 mb-2'>

        <p>{passed ? 'Congratulation' : 'Keep Learning'}</p>
        <p className='text-xl text-gray-300 py-3'>{userName}</p>

        <div className='bg-cyan-100 rounded-2xl mb-6 p-3'>
          {score} / {total}
        </div>

        <div className='text-lg text-gray-700'> {percentage.toFixed(0)}% Correct </div>
        
        <div className='flex items-center justify-center gap-2 my-3'>
          {passed ? (
            <>
              <Check className='text-green-600' size={24}/>
              <span className='text-green-600 text-xl '>Passed</span>
            </>
          ):(
            <>
            <X className='text-green-600' size={24}/>
            <span className='text-red-600 text-xl '>Not Passed</span>
            </>
          )
        }
        </div>




      </div>

        <div className='flex gap-3 items-center justify-center'>
          <button className='btn-primary' onClick={onBackHome}> Back to home</button>
          <button className='btn-primary' onClick={onViewDashboard}> Go to Dashboard</button>
        </div>

      </div>
    </div>
  )
}

export default ResultView

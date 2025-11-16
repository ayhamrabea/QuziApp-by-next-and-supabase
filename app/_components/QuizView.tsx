import React, { useState } from 'react'
import ProgressBar from './ProgressBar';
import QuestionDisplay from './QuestionDisplay';
import { Quiz, QuizResult } from '@/types/quiz';


interface QuizViewProps {
  quiz: Quiz;
  userName: string;
  onExit : () => void;
  
  onComplete: (result: QuizResult) => void;
}
function QuizView({quiz, userName, onExit, onComplete}:QuizViewProps) {

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)

  const [answers, setAnswers] = useState<number[]>([]);
  const [loading, setLoading] = useState(false)


  const handleNext = async()=> {
    if(selectedAnswer === null)return

    const newAnswers = [...answers, selectedAnswer]
    setAnswers(newAnswers)

    if(currentQuestion < quiz.questions.length -1){
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
    }else{
      await submitQuiz(newAnswers)
    }

  }

    const submitQuiz = async (finalAnswers:number[]) => {
      setLoading(true)
      try {
        const res = await fetch("/api/quizzes/submit",{
          method:"POST",
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({
            fullName:userName,
            topic: quiz.name.toLowerCase(),
            answers: finalAnswers

           })
        })

         if (!res.ok) throw new Error('Failed to submit');

         const result = await res.json()
         onComplete(result)
      } catch (error) {
        console.error('Error submitting quiz:', error);
      alert('Failed to submit quiz. Please try again.');
      }finally{
        setLoading(false)
      }
    }

    const question = quiz.questions[currentQuestion]

    const isLastQuestion = currentQuestion  === quiz.questions.length -1
  return (
    <div className='min-h-screen bg-white flex items-center justify-center p-4 bg-primary'>
      <div className='bg-white border-2 border-gray-200 rounded-2xl shadow-2xl p-8 max-w-2xl w-full'>

        {/* Header */}

        <div className='my-3'>
          <div className='flex justify-between items-center mb-4'>
            <h2 className='text-2xl font-bold text-gray-800'>{quiz?.icon} {quiz?.name} Quiz</h2>

            <span className='text-gray-600 font-semibold'>
              {currentQuestion + 1} / {quiz?.questions?.length}
            </span>

          </div>
          <ProgressBar
            total= {quiz.questions.length}
            current={currentQuestion + 1}
          />


        </div>
        <QuestionDisplay
          question={question.question}
          options={question.options}
          selectedAnswer={selectedAnswer}
          onSelect={setSelectedAnswer}
          
        />

        <div className='flex items-center justify-center gap-3'>
          <button className='btn-primary' onClick={onExit}>Exit</button>
          <button className='btn-primary'
          disabled={ selectedAnswer === null || loading}
          onClick={handleNext}>
           {loading ? "Submitting..." : isLastQuestion ? "Finish quiz" : "Next Question"}</button>
        </div>
      </div>
    </div>
  )
}

export default QuizView
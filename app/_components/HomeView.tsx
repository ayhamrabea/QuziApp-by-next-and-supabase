"use client"


import { BookOpen } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import QuizCard from './QuizCard';

interface HomeViewProps {
    onStartQuiz:(quizId:string , quiz:any) => void;
    onViewDashboard: () => void;
}




function HomeView ({onStartQuiz , onViewDashboard} : HomeViewProps)  {

    const [quizzes , setQuizzes] = useState<any[]>([]);
    const [loading , SetLoading] = useState(true)

    // Fetch quizzes

    useEffect(() => {
        fetchQuizzes()
    },[])

    const fetchQuizzes = async () => {

        try {
            const res = await fetch('../api/quizzes')
            const data = await res.json()
            setQuizzes(data.quizzes)
        } catch (error) {
            console.log('error fetching quizzes' , error)
        }finally{
            SetLoading(false)
        }
    }

    const handleSartQuiz = (quizId: string) => {
        const quiz = quizzes.find(q => q.id === quizId )
        onStartQuiz(quizId , quiz)
    }

  return (
        <div className='min-h-screen bg-white'>
            <div className=' container mx-auto px-4 py-8'>

                {/* Header */}
                
                <div className='text-center mb-12'>
                    <h1 className=' text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-50 to-cyan-400'> Web Development Quiz</h1>
                    <p className='text-gray-500 text-xl'>Test your knowledge track your progress</p>
                </div>
                

                {/* Dashboard button */}
                
                <div className='flex items-center justify-center mb-8'>
                    <button className='btn-primary'> <BookOpen></BookOpen> View Dashboard</button>
                </div>

                {/* Loading */}
                {loading && (
                    <div className='text-center py-12'>
                        <div className='animate-spin rounded-full w-16 h-16 border-t-4 border-b-4 bg-gradient-to-r from-emerald-500 to-cyan-400 mx-auto'></div>
                    </div>
                )}

                {/* Quiz Cards */}
                {!loading && (
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
                        {quizzes?.map((quiz) => (
                            <QuizCard 
                                key = {quiz?.id}
                                id= {quiz?.id}
                                name = {quiz?.name}
                                icon = {quiz.icon}
                                questionCount = {quiz.questionCount}
                                onStart = {handleSartQuiz}
                            />
                        ))}
                    </div>
                )}

            </div>
        </div>
  )
}

export default HomeView

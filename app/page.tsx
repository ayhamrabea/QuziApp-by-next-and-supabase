"use client"


import { useState } from "react";
import HomeView from "./_components/HomeView";
import QuizView from "./_components/QuizView";
import ResultView from "./_components/ResultView";
import DashboardView from "./_components/DashboardView";
import NameInputView from "./_components/NameInputView";

export default function Home() {

  type View = 'home' | 'nameInput' | 'quiz' | 'result' | 'dashboard'

  const [selectedQuize , setSelectedQuize] = useState<any>(null)
  const [userName , setUserName] = useState('')
  const [result , setResult] = useState<any>(null)

  const [view , setView] = useState<View>('home')


// Handler: Start quiz
  const handlerStartQuiz = (quizId:string , quiz:any) => {
    setSelectedQuize(quiz)
    setView('nameInput')
  }


  // Handler: submit name and start quiz
  const handleNameSubmit = (name:string , quizData:any) => {
    setUserName(name)
    setSelectedQuize({...selectedQuize,...quizData} )
    setView('quiz')
  }

  // Handler: cancle name input 
  const handleCanslNameInput = () => {
    setSelectedQuize(null)
    setView('home')
  }

  // Handler: reset to home
  const handleReset = () => {
    setView('home')
    setSelectedQuize(null)
    setUserName('')
    setResult(null)
  }

  // Handler: reset to home
  const handleQuizComplete = (resulData:any) => {
    setResult(resulData)
    setView('result')

  }


  if(view === 'home'){
      return (
        <HomeView
          onStartQuiz={handlerStartQuiz}
          onViewDashboard={() => setView('dashboard')}
        />
    );
  }

  if(view === 'nameInput'){
      return (
        <NameInputView
          quiz = {selectedQuize}
          onCancel = {handleCanslNameInput}
          onSubmit = {handleNameSubmit}
        />
    );
  }

  if(view === 'quiz'){
      return (
        <QuizView 
          quiz = {selectedQuize}
          userName = {userName}
          onExit = {handleReset}
          onComplete = {handleQuizComplete}
          
        />
    );
  }

  if(view === 'result'){
      return (
        <ResultView
        userName = {userName}
        score = {result.score}
        passed = {result.passed}
        total = {result.totalQuestions}
        onBackHome = {handleReset}
        onViewDashboard={() => setView('dashboard')}
        />
    );
  }

  if(view === 'dashboard'){
      return (
        <DashboardView
         onBackHome = {handleReset}
        />
    );
  }


  return null;

}

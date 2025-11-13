import { quizData } from "@/data/quizzes"
import { supabase } from "@/lib/supabaseClient"
import { NextResponse } from "next/server"


export async function POST(request : Request) {
    try {
        const {fullName , topic , answers} = await request.json()

        // validate input
        if(!fullName || !topic || !answers || !Array.isArray(answers)){
            return NextResponse.json( {error: 'Invalid input data'} , {status:500})
        }

        const quiz = quizData[topic]
        let score = 0
        answers.forEach((answer , index) => {
            if(answer === quiz.questions[index].correct){
                score++
            }
        });

        const totalQuestions = quiz.questions.length
        const passed = (score / totalQuestions) >= 0.6  // 60% pass rate

        const {data , error } = await supabase.from('quiz_results').insert([

            {
                full_name : fullName,
                topic : quiz.name,
                score : score,
                passed : passed,
                total_questions : totalQuestions

            }
        ]).select()

        if(error){
            console.error('supabase error')
            return NextResponse.json( {error: 'failed to save to supabase'} , {status:500})
        }

        return NextResponse.json({
            score,
            totalQuestions,
            passed,
            percentage: Math.round((score / totalQuestions) * 100 ),
            id: data[0].id
        })

    } catch (error) {
        console.error('submit error')
        return NextResponse.json( {error: 'failed to submit quiz'} , {status:500})
    }
}
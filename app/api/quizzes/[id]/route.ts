import { quizData } from "@/data/quizzes";
import { NextResponse } from "next/server";


export async function GET(request: Request , {params}:{params : {id:string}}) {
    try {
        const quiz = quizData[params.id]

        // Return questions without answers

        const questionsWithoutAnswers = quiz.questions.map(q => ({
            question : q.question,
            options : q.options
        }))

        return NextResponse.json({
            name:quiz.name,
            icon:quiz.icon,
            questions: questionsWithoutAnswers
        })

    } catch (error) {
        return NextResponse.json( {error: 'failed to fetch quizz'} , {status:500})
    }
}
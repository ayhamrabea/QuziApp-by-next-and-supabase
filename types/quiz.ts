
export interface Questions {
    question : string,
    options: string[],
    correct: number
}

export interface Quiz {
    name: string,
    icon: string,
    questions : Questions[]
}


export interface QuizData {

    [ key : string ] : Quiz
}
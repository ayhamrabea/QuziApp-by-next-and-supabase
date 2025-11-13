import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);


// Database types for TypeScript

export interface QuizResult {
    id?: number,
    full_name: string,
    topic: string,
    score: number,
    total_questions: number,
    passed: boolean,
    created_at?: string
}
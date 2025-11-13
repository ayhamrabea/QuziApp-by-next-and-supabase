import { supabase } from "@/lib/supabaseClient";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const {data , error} = await supabase.from('quiz_results').select('*').order('created_at' , {ascending:false})

        if(error){
            console.error('supabase error')
            return NextResponse.json( {error: 'failed to fetch results'} , {status:500})
        }

        return NextResponse.json({results : data})

    } catch (error) {
        console.error('Fetch results error')
        return NextResponse.json( {error: 'failed to Fetch results'} , {status:500})
    }
}
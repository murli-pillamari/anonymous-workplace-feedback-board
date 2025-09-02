import {NextResponse} from 'next/server'
export async function GET(request) {
    console.log('GET trigger!')
    return NextResponse.json({message: 'working get API'})
}
import {NextResponse} from 'next/server'
import BoardModel from '../../../../lib/models/BoardModel';
import { connectDB } from '../../../../lib/config/db';

async function loadDB(){
    await connectDB();
}

loadDB();

export async function GET(request) {
    console.log('GET trigger!')
    return NextResponse.json({message: 'working get API'})
}

export async function POST(request){
    const formData = await request.json()
    const feedbackData = {
        category: formData.category,
        message: formData.message
    }

    await BoardModel.create(feedbackData);
    console.log('board data inserted');
    return new NextResponse({ success: true, message: 'Data addedd successfully!'})
}
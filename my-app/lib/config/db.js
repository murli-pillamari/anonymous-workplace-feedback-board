import mongoose from 'mongoose';

export async function connectDB() {
    await mongoose.connect('mongodb+srv://murlipillamari6_db_user:NW1wt2sVvHqEMVjn@anonymous-feedback.salp0yu.mongodb.net/anonymous-workplace-feedback-board');
    console.log('DB connected!')
}
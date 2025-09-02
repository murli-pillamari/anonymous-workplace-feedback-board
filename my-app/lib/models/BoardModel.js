import mongoose from 'mongoose';

const Schema = mongoose.Schema({
    category : {
        type: String,
        required: true
    },
    message : {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now()
    }
})

const BoardModel = mongoose.models.board || mongoose.model('board',Schema);
export default BoardModel;
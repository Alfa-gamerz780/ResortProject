import mongoose from "mongoose";


const reviewSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    message : {
        type: String,
        required : true,
    },
    rating: {
        type: Number,
        default: 5,
        min: 1,
        max: 5,
    }
},{timestamps: true})

const Review = mongoose.model('Review', reviewSchema);

export default Review;
import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    roomId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Room',
        required: true,
    },
    roomName: {
        type: String,
        required: true,
        trim: true,
    },
    userName: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        trim: true,
    },
    phoneNo: {
        type: String,
        required: true,
        trim: true,
    },
    checkIn: {
        type: Date,
        required: true,
    },
    checkOut: {
        type: Date,
        required: true,
    },
    noOfGuest: {
        type: Number,
        required: true,
        min: 1,
    },
    noOfRoom: {
        type: Number,
        required: true,
        min: 1,
        default: 1,
    },
    nights: {
        type: Number,
        required: true,
        min: 1,
    },
    paymentAmount: {
        type: Number,
        required: true,
        min: 0,
    },
    specialRequest: {
        type: String,
        default: "",
        trim: true,
    },
    status: {
        type: String,
        enum: ["Confirmed", "CheckedIn", "CheckedOut", "Cancelled"],
        default: "Confirmed",
    },
}, { timestamps: true });

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;

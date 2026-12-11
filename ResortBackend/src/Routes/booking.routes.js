import express from 'express';
import {
    createBooking,
    deleteBooking,
    getAllBookings,
    updateBookingStatus,
} from '../Controllers/booking.controller.js';
import { verifyJWT } from '../Middlewares/auth.middleware.js';

const bookingRouter = express.Router();

bookingRouter.post('/add', createBooking);
bookingRouter.get('/all', verifyJWT, getAllBookings);
bookingRouter.patch('/status/:id', verifyJWT, updateBookingStatus);
bookingRouter.delete('/delete/:id', verifyJWT, deleteBooking);

export default bookingRouter;

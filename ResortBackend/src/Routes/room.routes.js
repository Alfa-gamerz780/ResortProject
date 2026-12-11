import express from 'express';
import { addRoom, deleteRoom, editRoom, getRoom } from '../Controllers/room.controllers.js';
import upload from '../Middlewares/upload.middleware.js';
import { verifyJWT } from '../Middlewares/auth.middleware.js';

const roomRouter = express.Router();

roomRouter.post('/add', verifyJWT, upload.single("roomImage"), addRoom);
roomRouter.get('/fetch', getRoom);
roomRouter.delete('/delete/:id', verifyJWT, deleteRoom);
roomRouter.put('/update/:id', verifyJWT, upload.single("roomImage"), editRoom);

export default roomRouter;

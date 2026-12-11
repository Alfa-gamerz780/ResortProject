import express from 'express';
import { addQuarry, deleteQuarry, getQuarry } from '../Controllers/quarry.controller.js';
import { verifyJWT } from '../Middlewares/auth.middleware.js';

const quarryRouter = express.Router();

quarryRouter.post('/add', addQuarry);
quarryRouter.get('/get', verifyJWT, getQuarry);
quarryRouter.delete('/delete/:id', verifyJWT, deleteQuarry);

export default quarryRouter;

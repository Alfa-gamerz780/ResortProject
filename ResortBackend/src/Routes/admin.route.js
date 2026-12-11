import express from 'express';
import {
    addAdmin,
    checkAuth,
    deleteAdmin,
    getAdmin,
    getAllStaff,
    loginAdmin,
    logoutAdmin,
    updateAdmin,
} from '../Controllers/admin.controller.js';
import { verifyJWT } from '../Middlewares/auth.middleware.js';
import Login from '../Models/admin.model.js';

const router = express.Router();

const allowFirstAdminOrAuth = async (req, res, next) => {
    const count = await Login.countDocuments();
    if (count === 0) {
        return next();
    }
    return verifyJWT(req, res, next);
};

// Routes
router.post('/add', allowFirstAdminOrAuth, addAdmin);
router.post('/auth', loginAdmin);
router.post('/logout', logoutAdmin);
router.get('/staff', verifyJWT, getAllStaff);
router.get('/staff/:id', verifyJWT, getAdmin);
router.put('/staff/:id', verifyJWT, updateAdmin);
router.delete('/staff/:id', verifyJWT, deleteAdmin);
router.get('/verify', checkAuth);

export default router;

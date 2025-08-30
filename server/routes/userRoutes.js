import express from 'express';
import userAuth from '../middleware/userAuth.js';
import authorizeRole from '../middleware/roleMiddleWare.js';
import { getUserData } from '../controller/user/userController.js';

const userRouter = express.Router();

// any logged-in by user
userRouter.get('/data', userAuth, getUserData);

// only by admin
userRouter.get('/admin-only', userAuth, authorizeRole('admin'),(req,res)=>{
    res.json({success: true, message: 'Admin route accessed!'});
});

// only by officeOwner

userRouter.get('/office-owner', userAuth, authorizeRole('OfficeOwner'), (req,res) => {
    res.json({ success: true, message: 'Office Owner route accessed!' });
});

export default userRouter;
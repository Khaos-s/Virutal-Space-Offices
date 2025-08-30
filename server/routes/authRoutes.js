import express from 'express';
import {registerController, loginController, logoutController} from '../controller/auth/authController.js';
import userAuth from '../middleware/userAuth.js';

const authRouter = express.Router(); // <-- declare first

// Routes
authRouter.get('/is-auth', userAuth, (req, res) => {
  res.json({ success: true });
});

authRouter.post('/register', registerController);
authRouter.post('/login', loginController);
authRouter.post('/logout', logoutController);

export default authRouter;

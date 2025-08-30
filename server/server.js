import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from "./config/mongoDB.js";
import authRouter from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';
import session from "express-session";




const app = express();  

const portServer = process.env.PORT || 4000;

connectDB() // database connection

app.use(cors())
// middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(session({
  secret: "supersecretkey",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false, // true in production with https
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  }
}));

app.get('/', (req,res) => res.send("API Working"));
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

app.listen(portServer, () => console.log(`Server started on PORT: ${portServer}`));
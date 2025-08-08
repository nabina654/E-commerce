import express from 'express';
import productRoutes from './routes/productRoutes.js'
import authRoute from './routes/authRoute.js'
import connectDb from './config/database.js';
import dotenv from 'dotenv';
import cors from 'cors'
import cookieParser from 'cookie-parser';
import orderRoute from './routes/orderRoute.js';

dotenv.config();

const app = express();
app.use(cors(
    {origin: 'http://localhost:5173',
     credentials:true  
    }
));
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

connectDb()

app.get("/hello",(req, res)=>{
    console.log("hello")
    res.send("Server is running")
})

app.use('/product',productRoutes)
app.use('/auth', authRoute)
app.use('/order',orderRoute)

app.listen(4000, () => {
    console.log("port started successfully")
})
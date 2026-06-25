import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import chatbotRoutes from './routs/chatbot.routs.js';



const app = express();
dotenv.config();



// middleware
app.use(express.json());
app.use(cors());




const port = process.env.PORT || 3000;




// Database connection code 
mongoose.connect(process.env.MONGOS_URI)
.then(()=>{
    console.log('Database connected successfully');
}).catch(()=>{
    console.log('Database connection failed');
})


//defining routs 
app.use('/bot/v1/',chatbotRoutes)

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`sayeeed lestening port  ${port}`);
});
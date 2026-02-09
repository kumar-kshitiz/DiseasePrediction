import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

app.listen(8080,()=>{
    console.log("8080 is listening");
});
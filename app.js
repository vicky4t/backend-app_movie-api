import express from 'express';
import 'dotenv/config';

const app = express();

const port = 4000;

app.get("/", (req , res)=>{
    res.send("hello mera bhai ");
});

app.get("/login",(req , res)=>{
    res.send("all right");
});

app.listen(process.env.PORT, ()=>{
    console.log("chal raha hai ",process.env.PORT);
    
});
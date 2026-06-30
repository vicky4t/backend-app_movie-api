import express from "express";
import "dotenv/config";
import { connectDB, disconnectDB } from "./config/db.js";

// import route 
import movieRoute from "./routes/movie.route.js";
import authRoute from "./routes/auth.route.js";
import login from "./routes/auth.route.js";

connectDB();
const app = express();
app.use(express.json());

const port = process.env.PORT || 5000



// api route 

app.use("/movie", movieRoute);
app.use("/auth", authRoute);


app.listen(port, ()=>{
    console.log(`server is running on this port ${port}`);
});
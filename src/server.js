import express from "express";
import "dotenv/config";
import { connectDB, disconnectDB } from "./config/db.js";

// import route 
import movieRoute from "./routes/movie.route.js";
import authRoute from "./routes/auth.route.js";
import login from "./routes/auth.route.js";
import watchListRoute from "./routes/watchList.route.js";

connectDB();
const app = express();
app.use(express.json());

const port = process.env.PORT || 5000



// api route 

app.use("/movie", movieRoute);
app.use("/auth", authRoute);
app.use("/watchlist", watchListRoute)


app.listen(port, "0.0.0.0",()=>{
    console.log(`server is running on this port ${port}`);
});
import dotenv from 'dotenv'
import express, { json } from'express';
import cookieParser from 'cookie-parser';
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import watchListRoutes from "./routes/watchlistRoutes.js"
import { connectDB, disconnectDB } from '../config/db.js';


dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended: true}));


app.use("/api/v1/movies", movieRoutes)
app.use("/api/v1/user", authRoutes)
app.use("/api/v1/watchlist", watchListRoutes)



app.listen(PORT, () => {
    console.log(`Server is still alive...`)
});



//? handle unhandled promise rejections(e.g. database connection errors)
process.on("unhandledRejection", (err) => {
    console.log("Unhandled Rejection: ", err);

    server.close(async () => {
        await  disconnectDB();
        process.exit(1);
    })
})


//? handle uncaught exceptions
process.on("uncaughtException", async(err) => {
    console.error("Uncaught Exception: ", err);
    await disconnectDB();
    process.exit(1);
})



//? Graceful shutdown
process.on("SIGTERM", async() => {
    console.log("SIGTERM received, shutting down gracefully");
    server.close(async() => {
        await disconnectDB();
        process.exit(0);
    })

})
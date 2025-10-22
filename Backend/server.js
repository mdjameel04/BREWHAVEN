import express from "express";
import bcrypt from "bcryptjs"
import cors from "cors";
import dotenv from "dotenv";
import otpRoutes from "./Router/otp.js";

dotenv.config();

const app = express();
//middleware
app.use(cors())
app.use(express.json());

// router
 app.use("/api", otpRoutes)



const port = process.env.PORT || 5000;


app.listen(port, ()=> {
    console.log(`server is running succefully on ${port}`)
})

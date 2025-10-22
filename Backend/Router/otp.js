import { sendotp,verifyOtp } from "../Controllers/Controller.js";
import express from "express";

const router = express.Router();

router.post('/send-otp', sendotp)
router.post('/verify-otp', verifyOtp)

export default router
import { generateOtp } from "../Utils/generateOtp.js";

const otpStore = {}

export const sendotp = (req,res)=>{
    const {phone} = req.body;
    if (!phone) return res.status(400).json({msg: "phone number is required"})
  
        const otp = generateOtp();
        const expires = Date.now() + 3 *60*1000;

        otpStore[phone] = {otp, expires} 
        console.log(`OTP for ${phone} is ${otp}`);
return res.status(200).json({msg:"otp sent succesfully"})
};

export const verifyOtp = (req,res)=>{
    const {phone,otp} = req.body;
    if(!phone || !otp) 
        return res.status(400).json({msg:"phone and otp are required"})

const record = otpStore[phone]

if(!record) return res.status(400).json({ msg: "No OTP sent to this number" });
if(record.expires<Date.now()){
    delete otpStore[phone];
    return res.status(400).json({ msg: "OTP expired" });
} 
if(record.otp !== otp) return res.status(400).json({ msg: "OTP invalid" });
delete otpStore[phone]; // remove used OTP
  return res.json({ msg: "OTP verified successfully ✅" });
}


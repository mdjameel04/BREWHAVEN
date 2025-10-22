import React, { useState } from "react";
import axios from "axios";

const OTP = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1); // 1 = enter phone, 2 = enter OTP
  const [message, setMessage] = useState("");

  const sendOTP = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/send-otp", { phone });
      setMessage(res.data.msg);
      setStep(2);
    } catch (err) {
      setMessage(err.response?.data?.msg || "Error sending OTP");
    }
  };

  const verifyOTP = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/verify-otp", { phone, otp });
      setMessage(res.data.msg);
      setStep(1);
      setPhone("");
      setOtp("");
    } catch (err) {
      setMessage(err.response?.data?.msg || "Error verifying OTP");
    }
  };

  return (
      <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-lg text-center">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">OTP Authentication</h2>

      {message && <p className="mb-4 text-sm text-green-600">{message}</p>}

      {step === 1 && (
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={sendOTP}
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Send OTP
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={verifyOTP}
            className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
          >
            Verify OTP
          </button>
        </div>
      )}
    </div>
  );
};

export default OTP;

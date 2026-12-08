import Razorpay from "razorpay";
import dotenv from "dotenv";

dotenv.config();

const keyId = process.env.RAZORPAY_KEY_ID?.trim();
const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

// Safe debug check (does not print the secret)
console.log("Razorpay key id:", keyId);
console.log("Razorpay secret length:", keySecret?.length);

if (!keyId || !keySecret) {
  console.error("Razorpay keys are missing. Check backend/services/billing/.env");
}

const razorpay = new Razorpay({
  key_id: keyId,
  key_secret: keySecret,
});

export default razorpay;
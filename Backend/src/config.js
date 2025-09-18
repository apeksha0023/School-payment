import dotenv from "dotenv";
dotenv.config();

console.log("✅ ENV Loaded MONGO_URI:", process.env.MONGO_URI);

const config = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiry: process.env.JWT_EXPIRY || "1h",
  pgKey: process.env.PG_KEY,
  paymentApiKey: process.env.PAYMENT_API_KEY,
  schoolId: process.env.SCHOOL_ID,
};

export default config;

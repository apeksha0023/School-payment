import mongoose from "mongoose";

const studentInfoSchema = new mongoose.Schema({
  name: String,
  id: String,
  email: String,
});

const orderSchema = new mongoose.Schema(
  {
    school_id: { type: String, required: true },
    trustee_id: { type: String, required: true },
    student_info: studentInfoSchema,
    gateway_name: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);

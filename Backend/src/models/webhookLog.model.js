import mongoose from "mongoose";

const webhookLogSchema = new mongoose.Schema(
  {
    payload: { type: Object },
    receivedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("WebhookLog", webhookLogSchema);

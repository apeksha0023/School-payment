import WebhookLog from "../models/webhookLog.model.js";
import OrderStatus from "../models/orderStatus.model.js";

export const handleWebhook = async (req, res) => {
  try {
    const payload = req.body;
    await WebhookLog.create({ payload });

    const orderInfo = payload.order_info;
    if (orderInfo) {
      await OrderStatus.findOneAndUpdate(
        { collect_id: orderInfo.order_id },
        {
          order_amount: orderInfo.order_amount,
          transaction_amount: orderInfo.transaction_amount,
          payment_mode: orderInfo.payment_mode,
          payment_details: orderInfo.payemnt_details,
          bank_reference: orderInfo.bank_reference,
          payment_message: orderInfo.Payment_message,
          status: orderInfo.status,
          error_message: orderInfo.error_message,
          payment_time: orderInfo.payment_time,
        },
        { upsert: true, new: true }
      );
    }

    res.json({ message: "Webhook processed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

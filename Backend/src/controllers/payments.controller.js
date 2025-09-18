import Order from "../models/order.model.js";

export const createPayment = async (req, res) => {
  try {
    const { school_id, trustee_id, student_info, gateway_name, order_amount } = req.body;

    const order = new Order({ school_id, trustee_id, student_info, gateway_name });
    await order.save();

    // Dummy: simulate redirect link from payment gateway
    const redirectUrl = `https://payment-gateway.com/pay/${order._id}`;

    res.json({ orderId: order._id, redirectUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

import Order from "../models/order.model.js";
import OrderStatus from "../models/orderStatus.model.js";
import mongoose from "mongoose";

export const getAllTransactions = async (req, res) => {
  try {
    const transactions = await OrderStatus.aggregate([
      {
        $lookup: {
          from: "orders",
          localField: "collect_id",
          foreignField: "_id",
          as: "order",
        },
      },
      { $unwind: "$order" },
      {
        $project: {
          collect_id: 1,
          school_id: "$order.school_id",
          gateway: "$order.gateway_name",
          order_amount: 1,
          transaction_amount: 1,
          status: 1,
          custom_order_id: "$order._id",
        },
      },
    ]);
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getTransactionsBySchool = async (req, res) => {
  try {
    const { schoolId } = req.params;
    const transactions = await OrderStatus.aggregate([
      {
        $lookup: {
          from: "orders",
          localField: "collect_id",
          foreignField: "_id",
          as: "order",
        },
      },
      { $unwind: "$order" },
      { $match: { "order.school_id": schoolId } },
    ]);
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const checkTransactionStatus = async (req, res) => {
  try {
    const { custom_order_id } = req.params;
    const order = await Order.findById(custom_order_id);
    if (!order) return res.status(404).json({ error: "Order not found" });

    const status = await OrderStatus.findOne({ collect_id: order._id });
    res.json({ status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

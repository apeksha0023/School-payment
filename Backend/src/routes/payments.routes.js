import express from "express";
import { createPayment } from "../controllers/payments.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create-payment", authMiddleware, createPayment);

export default router;

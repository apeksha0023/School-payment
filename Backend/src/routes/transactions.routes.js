import express from "express";
import {
  getAllTransactions,
  getTransactionsBySchool,
  checkTransactionStatus,
} from "../controllers/transactions.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getAllTransactions);
router.get("/school/:schoolId", authMiddleware, getTransactionsBySchool);
router.get("/status/:custom_order_id", authMiddleware, checkTransactionStatus);

export default router;

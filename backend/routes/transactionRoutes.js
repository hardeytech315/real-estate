import express from "express";
import { buyProperty } from "../controllers/transactionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:id/buy", protect, buyProperty);

export default router;
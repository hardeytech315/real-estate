import express from "express";
import { createProperty, getProperties } from "../controllers/propertyController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", getProperties);
router.post("/", protect, authorize("admin"), createProperty);

export default router;
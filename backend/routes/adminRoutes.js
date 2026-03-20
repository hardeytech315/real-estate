import express from "express";
import { getUsers, createAdmin } from "../controllers/adminController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/users", protect, authorize("admin"), getUsers);
router.post("/create-admin", protect, authorize("admin"), createAdmin);

export default router;
import express from "express";
import authorize from "../middleware/role.middleware.js";
import {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} from "../controllers/record.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, createRecord);
router.get("/", authMiddleware, getRecords);
router.put("/:id", authMiddleware, updateRecord);
router.delete("/:id", authMiddleware, deleteRecord);

router.delete("/:id", authMiddleware, authorize("admin"), deleteRecord);

// admin + analyst can update
router.put("/:id", authMiddleware, authorize("admin", "analyst"), updateRecord);

export default router;

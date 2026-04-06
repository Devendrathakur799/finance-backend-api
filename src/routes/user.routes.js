import express from "express";
import { registerUser, loginUser } from "../controllers/user.controller.js";

const router = express.Router();

//  Register
router.post("/register", registerUser);

//  Login
router.post("/login", loginUser);

// Test route (optional)
router.get("/test", (req, res) => {
  res.json({ message: "User route working" });
});

export default router;

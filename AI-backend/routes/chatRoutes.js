import express from "express";
import rateLimit from "express-rate-limit";
import { chatHandler } from "../controllers/chatController.js";

const router = express.Router();

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
});

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Chat API Running 🚀",
  });
});

router.post("/", chatLimiter, chatHandler);

export default router;
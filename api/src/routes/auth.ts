import { Router } from "express";
import {
  loginUser,
  logoutUser,
  registerUser,
} from "../controllers/authController";
import { protect, authorize } from "../middleware/authMiddleware";

const router = Router();

// Endpoint URL: POST /api/auth/register
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

router.get("/profile", protect, (req: any, res) => {
  res.json({ user: req.user });
});

router.get("/admin", protect, authorize("admin"), (req, res) => {
  res.json({ message: "Welcome to the admin panel" });
});

export default router;

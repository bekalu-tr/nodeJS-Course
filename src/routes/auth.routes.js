import { register, login } from "../controllers/auth.controller.js";
import verifyToken from "../middleware/auth.middleware.js";
import limiter from "../middleware/rate.limit.middleware.js";
import e from "express";
const router = e.Router();

router.post("/register", register);
router.post("/login", limiter, login);
router.get("/profile", verifyToken, (req, res) => {
  res.json({
    message: "Welcome to your profile.",
    user: req.user,
  });
});

export default router;

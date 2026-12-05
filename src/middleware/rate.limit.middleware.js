import { rateLimit } from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5,
  message: {
    message: "Too many request.",
  },
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

export default limiter;

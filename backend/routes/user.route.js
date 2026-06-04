import express from "express";
import {
  filterUser,
  signinUser,
  signupUser,
  updateUser,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.route("/signup").post(signupUser);
router.route("/signin").post(signinUser);
router.route("/updateuser").put(authMiddleware, updateUser);
router.route("/bulk").get(filterUser);

export default router;

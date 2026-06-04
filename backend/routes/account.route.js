import express from "express"
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { balanceCheck, transfer } from "../controllers/account.controller.js";

const router = express.Router();

router.route("/balance").get(authMiddleware,balanceCheck)
router.route("/transfer").post(authMiddleware,transfer)



export default router
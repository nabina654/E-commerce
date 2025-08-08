import express, { Router } from "express";
import { createOrder, updateKhaltiUpdatePaymentStatus } from "../controllers/orderController.js";
import { isLoggedIn } from "../middleWare/isLoggedIn.js";

const router = express.Router();
router.post("/create", isLoggedIn,  createOrder);
router.post('/khaltiStatusUpdate', isLoggedIn, updateKhaltiUpdatePaymentStatus);

export default router;
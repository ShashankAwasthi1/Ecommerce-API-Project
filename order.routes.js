const express = require("express");
const orderController = require("../controllers/order.controller");
const { authMiddleware, adminMiddleware } = require("../middlewares/auth.middleware");

const router = express.Router();

router.use(authMiddleware);

router.post("/", orderController.placeOrder);
router.get("/", orderController.getMyOrders);
router.get("/:id", orderController.getOrder);
router.put("/:id/status", adminMiddleware, orderController.updateOrderStatus);

module.exports = router;


import { Router } from "express";
import {
  create,
  list,
  getById,
  updateStatus,
} from "../controllers/shipmentController";
import { authenticate } from "../middleware/authMiddleware";

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * tags:
 *   name: Shipments
 *   description: Shipment tracking and status management
 */

/**
 * @swagger
 * /api/shipments:
 *   post:
 *     summary: Create a shipment
 *     tags: [Shipments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - trackingNo
 *               - customerId
 *             properties:
 *               trackingNo:
 *                 type: string
 *                 example: TRK-1002
 *               description:
 *                 type: string
 *                 example: Electronics delivery
 *               customerId:
 *                 type: string
 *                 format: uuid
 *                 example: 3984421e-e1c6-41bb-b7e1-968d5f8a34db
 *     responses:
 *       201:
 *         description: Shipment created
 *       404:
 *         description: Customer not found
 */
router.post("/", create);

/**
 * @swagger
 * /api/shipments:
 *   get:
 *     summary: Get all shipments
 *     tags: [Shipments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Shipment list retrieved
 */
router.get("/", list);

/**
 * @swagger
 * /api/shipments/{id}:
 *   get:
 *     summary: Get shipment details
 *     tags: [Shipments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Shipment details retrieved
 *       404:
 *         description: Shipment not found
 */
router.get("/:id", getById);

/**
 * @swagger
 * /api/shipments/{id}/status:
 *   patch:
 *     summary: Update shipment status
 *     tags: [Shipments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum:
 *                   - PENDING
 *                   - PROCESSING
 *                   - SHIPPED
 *                   - IN_TRANSIT
 *                   - DELIVERED
 *                   - CANCELLED
 *                 example: IN_TRANSIT
 *     responses:
 *       200:
 *         description: Shipment status updated
 *       404:
 *         description: Shipment not found
 */
router.patch("/:id/status", updateStatus);

export default router;

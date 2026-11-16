
import { Router } from "express";
import {
  create,
  list,
  getById,
  update,
  remove,
} from "../controllers/customerController";
import { authenticate } from "../middleware/authMiddleware";

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * tags:
 *   name: Customers
 *   description: Customer management operations
 */

/**
 * @swagger
 * /api/customers:
 *   post:
 *     summary: Create a customer
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *             properties:
 *               name:
 *                 type: string
 *                 example: Amit Verma
 *               email:
 *                 type: string
 *                 example: amit@example.com
 *               phone:
 *                 type: string
 *                 example: "9876501234"
 *               address:
 *                 type: string
 *                 example: Thane, Maharashtra
 *     responses:
 *       201:
 *         description: Customer created
 *       401:
 *         description: Unauthorized
 */
router.post("/", create);

/**
 * @swagger
 * /api/customers:
 *   get:
 *     summary: Get all active customers
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Customer list retrieved
 */
router.get("/", list);

/**
 * @swagger
 * /api/customers/{id}:
 *   get:
 *     summary: Get customer by ID
 *     tags: [Customers]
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
 *         description: Customer details
 *       404:
 *         description: Customer not found
 */
router.get("/:id", getById);

/**
 * @swagger
 * /api/customers/{id}:
 *   patch:
 *     summary: Update customer details
 *     tags: [Customers]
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
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               address:
 *                 type: string
 *     responses:
 *       200:
 *         description: Customer updated
 *       404:
 *         description: Customer not found
 */
router.patch("/:id", update);

/**
 * @swagger
 * /api/customers/{id}:
 *   delete:
 *     summary: Soft delete a customer
 *     tags: [Customers]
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
 *         description: Customer soft deleted
 *       404:
 *         description: Customer not found
 */
router.delete("/:id", remove);

export default router;

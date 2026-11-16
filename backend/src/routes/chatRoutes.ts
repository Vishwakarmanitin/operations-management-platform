
import { Router } from "express";
import { chat } from "../controllers/chatController";
import { authenticate } from "../middleware/authMiddleware";

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * tags:
 *   name: AI Assistant
 *   description: AI-powered operational assistance
 */

/**
 * @swagger
 * /api/chat:
 *   post:
 *     summary: Send a message to the AI assistant
 *     description: Supports conversation history for contextual responses. Requires a configured AI provider with available API credits.
 *     tags: [AI Assistant]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - message
 *             properties:
 *               message:
 *                 type: string
 *                 example: How can I track a shipment?
 *               history:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     role:
 *                       type: string
 *                       enum: [user, assistant]
 *                     content:
 *                       type: string
 *                 example: []
 *     responses:
 *       200:
 *         description: AI response generated successfully
 *       401:
 *         description: Unauthorized
 *       502:
 *         description: AI provider request failed
 */
router.post("/", chat);

export default router;

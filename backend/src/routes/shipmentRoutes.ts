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

router.post("/", create);
router.get("/", list);
router.get("/:id", getById);
router.patch("/:id/status", updateStatus);

export default router;
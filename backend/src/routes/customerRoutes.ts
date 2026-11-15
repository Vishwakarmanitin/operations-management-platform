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

// All customer routes require authentication
router.use(authenticate);

router.post("/", create);
router.get("/", list);
router.get("/:id", getById);
router.put("/:id", update);
router.delete("/:id", remove);

export default router;
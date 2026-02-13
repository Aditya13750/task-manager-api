import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} from "../controllers/taskController.js";

import { protect } from "../middleware/authMiddleware.js";
import { body } from "express-validator";
import { validate } from "../middleware/validate.js";

const router = express.Router();

// CREATE + GET TASKS
router.route("/")
  .post(
    protect,
    [
      body("title").notEmpty().withMessage("Title is required"),
      body("description")
        .optional()
        .isLength({ max: 200 })
        .withMessage("Description too long")
    ],
    validate,
    createTask
  )
  .get(protect, getTasks);

// UPDATE + DELETE TASK
router.route("/:id")
  .put(
    protect,
    [
      body("title")
        .optional()
        .notEmpty()
        .withMessage("Title cannot be empty"),
      body("description")
        .optional()
        .isLength({ max: 200 })
        .withMessage("Description too long")
    ],
    validate,
    updateTask
  )
  .delete(protect, deleteTask);

export default router;

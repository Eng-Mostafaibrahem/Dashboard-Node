const express = require("express");
const { check } = require("express-validator");
const validateRequest = require("../middlewares/validateRequest");
const uploadImageMiddleware = require("../middlewares/upload");
const ctrl = require("../controllers/announcementController");

const router = express.Router();

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post(
  "/",
  uploadImageMiddleware(true),
  [
    (check("title").notEmpty().withMessage("title is required"),
    check("content").notEmpty().withMessage("content is required")),
  ],
  validateRequest,
  ctrl.create
);

router.put(
  "/:id",
  uploadImageMiddleware(false),
  [
    check("title").optional().notEmpty(),
    check("content").optional().notEmpty(),
  ],
  validateRequest,
  ctrl.update
);

router.delete("/:id", ctrl.remove);

module.exports = router;

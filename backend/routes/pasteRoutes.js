const express = require("express");
const router = express.Router();
const {
  getPastes,
  getPasteById,
  createPaste,
  updatePaste,
  deletePaste
} = require("../controllers/pasteController");

router.get("/", getPastes);
router.get("/:id", getPasteById);
router.post("/", createPaste);
router.put("/:id", updatePaste);
router.delete("/:id", deletePaste);

module.exports = router;

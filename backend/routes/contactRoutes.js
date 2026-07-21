const express = require("express");
const router = express.Router();

const contactController = require("../controllers/contactController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, contactController.addContact);

router.get("/", protect, contactController.getContacts);

router.put("/:id", protect, contactController.updateContact);

router.delete("/:id", protect, contactController.deleteContact);

router.get("/count", protect, contactController.getContactCount);

module.exports = router;
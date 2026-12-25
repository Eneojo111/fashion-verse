const express = require("express");

const {
  createDesign,
  getDesigns,
  getSingleDesign,
  updateDesign,
  deleteDesign,
} = require("../controllers/designController.js");

const router = express.Router();

/* CREATE */
router.post("/", createDesign);

/* GET ALL */
router.get("/", getDesigns);

/* GET ONE */
router.get("/:id", getSingleDesign);

/* UPDATE */
router.put("/:id", updateDesign);

/* DELETE */
router.delete("/:id", deleteDesign);

module.exports = router;
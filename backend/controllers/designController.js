const Design = require("../models/Design.js");

/* ==================================================
   CREATE DESIGN
================================================== */
exports.createDesign = async (
  req,
  res
) => {
  try {
    const design = await Design.create(
      req.body
    );

    res.status(201).json({
      success: true,
      message: "Design created",
      design,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ==================================================
   GET ALL DESIGNS
================================================== */
exports.getDesigns = async (
  req,
  res
) => {
  try {
    const designs = await Design.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: designs.length,
      designs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ==================================================
   GET SINGLE DESIGN
================================================== */
exports.getSingleDesign = async (
  req,
  res
) => {
  try {
    const design = await Design.findById(
      req.params.id
    );

    if (!design) {
      return res.status(404).json({
        success: false,
        message: "Design not found",
      });
    }

    res.status(200).json({
      success: true,
      design,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ==================================================
   UPDATE DESIGN
================================================== */
exports.updateDesign = async (
  req,
  res
) => {
  try {
    const design =
      await Design.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!design) {
      return res.status(404).json({
        success: false,
        message: "Design not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Design updated",
      design,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ==================================================
   DELETE DESIGN
================================================== */
exports.deleteDesign = async (
  req,
  res
) => {
  try {
    const design =
      await Design.findByIdAndDelete(
        req.params.id
      );

    if (!design) {
      return res.status(404).json({
        success: false,
        message: "Design not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Design deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
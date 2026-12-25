const mongoose = require("mongoose");

const designSchema = new mongoose.Schema(
  {
    gender: {
      type: String,
      enum: ["male", "female"],
      required: true,
    },

    fabric: {
      type: String,
      required: true,
    },

    color: {
      type: String,
      required: true,
    },

    measurements: {
      chest: {
        type: Number,
        default: 40,
      },

      waist: {
        type: Number,
        default: 32,
      },

      length: {
        type: Number,
        default: 30,
      },

      sleeve: {
        type: Number,
        default: 25,
      },
    },

    createdBy: {
      type: String,
      default: "customer",
    },
  },
  {
    timestamps: true,
  }
);

const Design = mongoose.model(
  "Design",
  designSchema
);

module.exports = Design;
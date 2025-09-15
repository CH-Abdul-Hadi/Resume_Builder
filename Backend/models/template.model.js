import mongoose from "mongoose";

const templateSchema = new mongoose.Schema(
  {
    templateName: {
      type: String,
      required: true,
    },
    previewUrl: {
      type: String,
      required: true,
    },
    templateConfig: {
      sectionOrder: [],
      fontStyles: {
        type: String,
        default: "New Times Roman", 
      },
    },
  },
  { timestamps: true }
);

export const Template = mongoose.model("Template", templateSchema);

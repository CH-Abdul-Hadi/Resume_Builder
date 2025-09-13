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
      sectionOrder: ["about", "experience", "education", "skills"],
      fontStyles: {
        type: String,
        default: "New Times Roman", //can change to actual font later
      },
    },
  },
  { timestamps: true }
);

export const Template = mongoose.model("Template", templateSchema);

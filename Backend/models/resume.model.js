import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: User,
    },
    title: {
      type: String,
      required: true,
    },
    about: {
      type: String,
      maxLength: [3000, "About should contain 3000 characters"],
    },
    experience: [
      {
        role: {
          type: String,
          required: true,
        },
        company: {
          type: String,
          required: true,
        },
        duration: [
          {
            startDate: {
              type: Date,
              required: true,
            },
            endDate: {
              type: Date,
              required: true,
            },
          },
        ],
      },
    ],
    education: [
      {
        instituteName: {
          type: String,
          required: true,
        },
        field: {
          type: String,
          required: true,
        },
        duration: [
          {
            startDate: {
              type: Number,
              required: true,
            },
            endDate: {
              type: Number,
              required: true,
            },
          },
        ],
      },
    ],
    contact: [
      {
        phone: {
          type: Number,
          required: true,
        },
        email: {
          type: String,
          required: true,
        },
        socialLinks: [
          {
            title: {
              type: String,
              required: true,
            },
            link: {
              type: String,
              required: true,
            },
          },
        ],
        address: {
          type: String,
        },
      },
    ],
    template: {
      type:mongoose.Schema.Types.ObjectId,
      ref:templateSchema
    }, //template schema is not yet defined
    skills: [],
  },
  { timestamps: true }
);

// Validation before saving
resumeSchema.pre("save", function (next) {
  
  if (this.experience?.length) {
    for (const exp of this.experience) {
      exp.duration?.forEach((d) => {
        if (d.startDate >= d.endDate) {
          return next(new Error("Experience startDate must be before endDate"));
        }
      });
    }
  }

  
  if (this.education?.length) {
    for (const edu of this.education) {
      edu.duration?.forEach((d) => {
        if (d.startDate >= d.endDate) {
          return next(new Error("Education startDate must be before endDate"));
        }
      });
    }
  }

  next();
});
export const ResumeData = mongoose.model("ResumeData", resumeSchema);

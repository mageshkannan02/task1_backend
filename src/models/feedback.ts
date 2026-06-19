import mongoose, { Schema } from "mongoose";
const feedbackSchema = new Schema(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: true,
      index: true,
    },
teacherId: {
      type: Schema.Types.ObjectId,
      ref: "Teacher",
      required: true,
    },
feedbackDate: {
      type: Date,
      required: true,
    },


    comment: String,
  },
  { timestamps: true }
);
export const Feedback = mongoose.model("Feedback", feedbackSchema);
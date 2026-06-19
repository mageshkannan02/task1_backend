import mongoose, { Schema } from "mongoose";
const xpTransactionSchema = new Schema(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    points: {
      type: Number,
      required: true,
    },
    reason: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);
export const XPTransaction = mongoose.model(
  "XPTransaction",
  xpTransactionSchema,
);

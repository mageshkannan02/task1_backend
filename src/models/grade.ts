import mongoose from "mongoose";
const gradeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    deletedAt: {
        type: Date,
        default: null,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });
export const Grade = mongoose.model("Grade", gradeSchema);
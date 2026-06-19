import mongoose from "mongoose";
const roleSchema = new mongoose.Schema({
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
export const Role = mongoose.model("Role", roleSchema);
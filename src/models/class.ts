import mongoose ,{Schema} from "mongoose";
const classSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    classId: {
        type: Schema.Types.ObjectId,
        required: true,
        unique: true,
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
export const Class = mongoose.model("Class", classSchema);
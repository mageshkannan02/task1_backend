import mongoose,{Schema} from "mongoose";
const teacherSchema = new mongoose.Schema({
    name: {
        type:String,
        required:true,
    },
    email: {
        type:String,
        required:true,
        unique:true,
    },
    password: {
        type: String,
        required:true,
    },
    organizationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required:true,
    },
    teacherId: {
        type: String,
        required:true,
        unique:true
    },
    
    subject: String,
     
    deletedAt: {
        type: Date,
        default: null,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
    
},  { timestamps: true })
export const Teacher = mongoose.model("Teacher", teacherSchema);
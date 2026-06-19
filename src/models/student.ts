import mongoose,{Schema} from "mongoose";
const studentSchema = new mongoose.Schema({
    name: {
        type:String,
        required:true,
    },
    email: {
        type:String,
        required:true,
        unique:true,
    },
    roleId:{
        type: Schema.Types.ObjectId,
        ref: "Role",
        required:true,
        unique:true,    
    },
    password: {
        type: String,
        required:true,
    },
    gradeId: {
        type:Schema.Types.ObjectId,
        ref: "Grade",
        required: true,

    },
    studentId: {
        type: String,
        required:true,
        unique:true
    },
    classId:{
        type:String,
        required:true,
    },
    organizationId: {
        type: Schema.Types.ObjectId,
        ref: "Organization",
        required:true,
    },
    totalXP: {
      type: Number,
      default: 0,
    },

    currentStreak: {
      type: Number,
      default: 0,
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
export const Student = mongoose.model("Student", studentSchema);
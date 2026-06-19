import moongoose from "mongoose";
const xpSchema = new moongoose.Schema({
     id:{
        type:String,
        required:true,
     
     },
     points:{
        type:Number,
        required:true,
        default:0,
     },
     deletedAt: {
        type: Date,
        default: null,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
   
     

},  { timestamps: true })
export const XP = moongoose.model("XP",xpSchema);
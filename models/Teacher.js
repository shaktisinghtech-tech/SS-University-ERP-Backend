import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema(
{
    employeeId:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },

    firstName:{
        type:String,
        required:true,
        trim:true
    },

    lastName:{
        type:String,
        required:true,
        trim:true
    },

    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },

    phone:{
        type:String,
        required:true
    },

    gender:{
        type:String,
        enum:["Male","Female","Other"],
        required:true
    },

    qualification:{
        type:String,
        required:true
    },

    experience:{
        type:Number,
        default:0
    },

    department:{
        type:String,
        required:true
    },

    designation:{
        type:String,
        required:true
    },

    salary:{
        type:Number,
        default:0
    },

    joiningDate:{
        type:Date,
        required:true
    },

    address:{
        type:String,
        default:""
    },

    isActive:{
        type:Boolean,
        default:true
    }

},
{
    timestamps:true
}
);

export default mongoose.model("Teacher",teacherSchema);
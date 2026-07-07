import mongoose from "mongoose";
import bcrypt from "bcrypt";

// ======================================
// User Schema
// ======================================

const userSchema = new mongoose.Schema({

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

        lowercase:true,

        trim:true

    },

    password:{

        type:String,

        required:true,

        minlength:6

    },

    role:{

        type:String,

        enum:[

            "admin",

            "teacher",

            "student"

        ],

        default:"student"

    },

    phone:{

        type:String,

        default:""

    },

    profileImage:{

        type:String,

        default:""

    },

    isVerified:{

        type:Boolean,

        default:false

    },

    isActive:{

        type:Boolean,

        default:true

    },

    lastLogin:{

        type:Date

    }

},
{

    timestamps:true

});


// ======================================
// Hash Password Before Save
// ======================================

userSchema.pre("save", async function () {

    if (!this.isModified("password")) {

        return;

    }

    this.password = await bcrypt.hash(this.password, 10);

});


// ======================================
// Compare Password
// ======================================

userSchema.methods.comparePassword =

async function(password){

    return await bcrypt.compare(

        password,

        this.password

    );

};


// ======================================

const User = mongoose.model(

    "User",

    userSchema

);

export default User;
import mongoose from "mongoose";

const resultSchema = new mongoose.Schema(
{
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: true
    },

    exam: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Exam",
        required: true
    },

    obtainedMarks: {
        type: Number,
        required: true
    },

    totalMarks: {
        type: Number,
        default: 100
    },

    percentage: {
        type: Number,
        default: 0
    },

    grade: {
        type: String,
        default: ""
    },

    resultStatus: {
        type: String,
        enum: ["Pass", "Fail"],
        default: "Pass"
    }

},
{
    timestamps: true
});

export default mongoose.model("Result", resultSchema);
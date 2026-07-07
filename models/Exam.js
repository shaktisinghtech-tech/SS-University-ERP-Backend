import mongoose from "mongoose";

const examSchema = new mongoose.Schema(
{
    title: {
        type: String,
        required: true,
        trim: true
    },

    examType: {
        type: String,
        enum: [
            "Internal",
            "Mid Semester",
            "Practical",
            "End Semester",
            "Back Paper"
        ],
        required: true
    },

    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Department",
        required: true
    },

    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },

    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subject",
        required: true
    },

    semester: {
        type: Number,
        required: true
    },

    examDate: {
        type: Date,
        required: true
    },

    startTime: {
        type: String,
        required: true
    },

    endTime: {
        type: String,
        required: true
    },

    totalMarks: {
        type: Number,
        default: 100
    },

    passingMarks: {
        type: Number,
        default: 40
    },

    roomNo: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        enum: [
            "Scheduled",
            "Completed",
            "Cancelled"
        ],
        default: "Scheduled"
    }

},
{
    timestamps: true
});

export default mongoose.model("Exam", examSchema);
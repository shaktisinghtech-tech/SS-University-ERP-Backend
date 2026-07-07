import Student from "../models/Student.js";
import Teacher from "../models/Teacher.js";
import Department from "../models/Department.js";
import Course from "../models/Course.js";
import Subject from "../models/Subject.js";
import Exam from "../models/Exam.js";
import Result from "../models/Result.js";

export const getAdminDashboard = async (req, res) => {

    try {

        const totalStudents = await Student.countDocuments();

        const totalTeachers = await Teacher.countDocuments();

        const totalDepartments = await Department.countDocuments();

        const totalCourses = await Course.countDocuments();

        const totalSubjects = await Subject.countDocuments();

        const totalExams = await Exam.countDocuments();

        const totalResults = await Result.countDocuments();

        res.status(200).json({

            success: true,

            data: {

                totalStudents,

                totalTeachers,

                totalDepartments,

                totalCourses,

                totalSubjects,

                totalExams,

                totalResults

            }

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};
import Teacher from "../models/Teacher.js";

// ======================================
// Create Teacher
// ======================================

export const createTeacher = async (req,res)=>{

    try{

        const teacher = await Teacher.create(req.body);

        return res.status(201).json({

            success:true,

            message:"Teacher Added Successfully.",

            data:teacher

        });

    }

    catch(error){

        console.error(error);

        return res.status(500).json({

            success:false,

            message:"Server Error"

        });

    }

};

// ======================================
// Get All Teachers
// ======================================

export const getTeachers = async (req,res)=>{

    try{

        const teachers = await Teacher.find().sort({

            createdAt:-1

        });

        return res.status(200).json({

            success:true,

            count:teachers.length,

            data:teachers

        });

    }

    catch(error){

        console.error(error);

        return res.status(500).json({

            success:false,

            message:"Server Error"

        });

    }

};
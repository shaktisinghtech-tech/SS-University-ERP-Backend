import multer from "multer";
import path from "path";
import fs from "fs";

// ======================================
// Create Upload Folder Automatically
// ======================================

const uploadPath = "uploads/students";

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

// ======================================
// Storage Configuration
// ======================================

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        console.log("Destination Called");

        cb(null, uploadPath);

    },

    filename: (req, file, cb) => {

        console.log("Uploading:", file.originalname);

        const uniqueName =
            Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname);

        cb(null, uniqueName);

    }

});

// ======================================
// File Filter
// ======================================

const fileFilter = (req, file, cb) => {

    console.log("File Received:", file);

    const allowedTypes = /jpg|jpeg|png/;

    const extname = allowedTypes.test(
        path.extname(file.originalname).toLowerCase()
    );

    const mimetype = file.mimetype.startsWith("image/");

    if (extname && mimetype) {

        cb(null, true);

    } else {

        cb(new Error("Only JPG, JPEG and PNG images are allowed."));

    }

};

// ======================================
// Upload Middleware
// ======================================

const upload = multer({

    storage,

    fileFilter,

    limits: {

        fileSize: 2 * 1024 * 1024

    }

});

export default upload;
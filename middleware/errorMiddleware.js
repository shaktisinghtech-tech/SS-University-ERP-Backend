// ======================================
// Global Error Handler
// ======================================

const errorHandler = (err, req, res, next) => {

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // ======================================
    // Invalid MongoDB ObjectId
    // ======================================

    if (err.name === "CastError") {

        statusCode = 400;
        message = `Resource not found with ID: ${err.value}`;

    }

    // ======================================
    // Duplicate Key Error
    // ======================================

    if (err.code === 11000) {

        const field = Object.keys(err.keyValue)[0];

        statusCode = 400;
        message = `${field} already exists.`;

    }

    // ======================================
    // Validation Error
    // ======================================

    if (err.name === "ValidationError") {

        statusCode = 400;
        message = Object.values(err.errors)
            .map(error => error.message)
            .join(", ");

    }

    // ======================================
    // Invalid JWT
    // ======================================

    if (err.name === "JsonWebTokenError") {

        statusCode = 401;
        message = "Invalid Token.";

    }

    // ======================================
    // Expired JWT
    // ======================================

    if (err.name === "TokenExpiredError") {

        statusCode = 401;
        message = "Token Expired.";

    }

    // ======================================
    // Response
    // ======================================

    return res.status(statusCode).json({

        success: false,

        message

    });

};

export default errorHandler;
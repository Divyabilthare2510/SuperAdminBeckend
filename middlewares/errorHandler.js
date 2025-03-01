exports.errorHandler = (err, req, res, next) => {
    console.error("Error:", err); // Log the error for debugging

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // Handle Sequelize Validation Errors
    if (err.name === "SequelizeValidationError") {
        statusCode = 400;
        message = "Validation error";
        return res.status(statusCode).json({
            message,
            errors: err.errors.map(error => error.message)
        });
    }

    // Handle Unique Constraint Errors (e.g., duplicate email)
    if (err.name === "SequelizeUniqueConstraintError") {
        statusCode = 409;
        message = "Duplicate entry: " + err.errors[0].message;
    }

    // Handle Sequelize Database Errors
    if (err.name === "SequelizeDatabaseError") {
        statusCode = 400;
        message = "Database error";
    }

    return res.status(statusCode).json({ message });
};



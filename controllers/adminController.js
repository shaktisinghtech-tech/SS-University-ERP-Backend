// ======================================
// Admin Dashboard
// ======================================

export const getDashboard = async (req, res) => {

    return res.status(200).json({

        success: true,

        message: "Welcome Admin Dashboard",

        user: req.user

    });

};
import jwt from "jsonwebtoken";
import Login from "../Models/admin.model.js";

export const verifyJWT = async (req, res, next) => {
    try {
        const token =
            req.cookies?.token ||
            req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized request",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await Login.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid access token",
            });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: error?.message || "Invalid access token",
        });
    }
};

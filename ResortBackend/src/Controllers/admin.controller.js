import Login from '../Models/admin.model.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const getCookieOptions = (req) => {
    const isHttps =
        req.secure ||
        req.headers["x-forwarded-proto"] === "https" ||
        process.env.NODE_ENV === "production";

    return {
        httpOnly: true,
        secure: Boolean(isHttps),
        sameSite: isHttps ? "none" : "lax",
        path: "/",
    };
};

const addAdmin = async (req, res) => {
    try {
        const data = req.body;

        if (!data.empEmail || !data.password || !data.empName) {
            return res.status(400).json({
                success: false,
                status: false,
                message: "Employee name, email and password are required",
            });
        }

        const existing = await Login.findOne({ empEmail: data.empEmail });
        if (existing) {
            return res.status(409).json({
                success: false,
                status: false,
                message: "Staff with this email already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);

        const user = await Login.create({
            ...data,
            password: hashedPassword,
        });

        const safeUser = user.toObject();
        delete safeUser.password;

        return res.status(201).json({
            success: true,
            status: true,
            message: 'Staff created successfully',
            staff: safeUser,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            status: false,
            message: error.message
        });
    }
};

const loginAdmin = async (req, res) => {
    try {
        const { empEmail, password } = req.body;

        const findEmp = await Login.findOne({ empEmail });

        if (!findEmp) {
            return res.status(401).json({
                success: false,
                message: "User Not Found"
            });
        }

        const isPasswordValid = await bcrypt.compare(password, findEmp.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Wrong Password"
            });
        }

        const token = jwt.sign(
            {
                id: findEmp._id,
                empEmail: findEmp.empEmail
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.cookie("token", token, {
            ...getCookieOptions(req),
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: "Login Successfully",
            token,
            user: {
                id: findEmp._id,
                empEmail: findEmp.empEmail,
                empName: findEmp.empName,
                role: findEmp.role,
            }
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Login Failed"
        });
    }
};

const logoutAdmin = async (req, res) => {
    try {
        res.clearCookie("token", getCookieOptions(req));

        return res.status(200).json({
            success: true,
            message: "Logout Successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Logout Failed"
        });
    }
};

const getAllStaff = async (req, res) => {
    try {
        const staff = await Login.find().select("-password").sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Fetched Staff",
            staff,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Can't get staff list",
        });
    }
};

const getAdmin = async (req, res) => {
    try {
        const { id } = req.params;

        const staff = await Login.findById(id).select("-password");

        if (!staff) {
            return res.status(404).json({
                success: false,
                message: "Staff not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Got Staff",
            staff,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Can't get staff"
        });
    }
};

const updateAdmin = async (req, res) => {
    try {
        const { id } = req.params;
        const data = { ...req.body };

        const staff = await Login.findById(id);
        if (!staff) {
            return res.status(404).json({
                success: false,
                message: "Staff not found",
            });
        }

        if (data.password && data.password.trim() !== "") {
            staff.password = await bcrypt.hash(data.password, 10);
        }

        staff.empName = data.empName ?? staff.empName;
        staff.empAge = data.empAge ?? staff.empAge;
        staff.empPhoneNo = data.empPhoneNo ?? staff.empPhoneNo;
        staff.empAadharNo = data.empAadharNo ?? staff.empAadharNo;
        staff.empEmail = data.empEmail ?? staff.empEmail;
        staff.empAddress = data.empAddress ?? staff.empAddress;
        staff.role = data.role ?? staff.role;

        await staff.save();

        const safeStaff = staff.toObject();
        delete safeStaff.password;

        return res.status(200).json({
            success: true,
            message: "Staff Updated Successfully",
            staff: safeStaff,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message || "Can't update staff",
        });
    }
};

const deleteAdmin = async (req, res) => {
    try {
        const { id } = req.params;

        if (req.user && String(req.user._id) === String(id)) {
            return res.status(400).json({
                success: false,
                message: "Cannot delete your own logged-in account",
            });
        }

        const deletedStaff = await Login.findByIdAndDelete(id);
        if (!deletedStaff) {
            return res.status(404).json({
                success: false,
                message: "Staff not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Staff Deleted Successfully",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Can't delete staff",
        });
    }
};

const checkAuth = async (req, res) => {
    try {
        const token =
            req.cookies?.token ||
            req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not Authenticated"
            });
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET);
        const staff = await Login.findById(decode.id).select("-password");

        if (!staff) {
            return res.status(401).json({
                success: false,
                message: "Not Authenticated"
            });
        }

        return res.status(200).json({
            success: true,
            user: {
                id: staff._id,
                empEmail: staff.empEmail,
                empName: staff.empName,
                role: staff.role,
            }
        });
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        });
    }
};

export {
    addAdmin,
    loginAdmin,
    logoutAdmin,
    getAllStaff,
    getAdmin,
    updateAdmin,
    deleteAdmin,
    checkAuth,
};

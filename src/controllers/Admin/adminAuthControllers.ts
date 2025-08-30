import { Request, Response } from "express";
import Admin from "../../models/adminModel";
import { hashPassword, comparePassword, generateToken } from "../../Utils/auth";

import {sendEmail} from "../../Utils/emailService"

// ✅ Register Admin
export const registerAdmin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const hashedPassword = await hashPassword(password);
    const newAdmin = new Admin({ email, password: hashedPassword });
    await newAdmin.save();

     res.status(201).json({ message: "Admin registered successfully", admin: newAdmin });

     await sendEmail(
  email,
  "Admin Account Created",
  `<p>Hello <b>${email}</b>,</p>
   <p>Your admin account has been successfully created.</p>
   <p>Welcome sir!!!!</p>`
);


  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error });
  }
};

// ✅ Login Admin
export const loginAdmin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await comparePassword(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    await admin.save();


    const token = generateToken(admin.email.toString());
// res.header("Authorization", `Bearer ${token}`).json({ message: "Login successful" });


     res.status(200).json({ message: "Login successful", token });

     await sendEmail(
  email,
  "Admin Login Successful",
  `<p>Hello <b>${email}</b>,</p>
   <p>You have successfully logged in to the admin dashboard.</p>
   <p>If this was not you, please reset your password immediately.</p>`
);





  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error });
  }
};

// ✅ Logout Admin (Remove token from DB)
export const logoutAdmin = async (_req: Request, res: Response) => {
  try {
      
    return res.status(200).json({ message: "Logout successful. Please remove token from client storage." });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error });
  }
};


// ✅ Get Profile (Protected)
export const getAdminProfile = async (req: Request, res: Response) => {
  try {
    const { id } = req.body; // Get ID from request body

    if (!id) {
      return res.status(400).json({ message: "Admin ID is required" });
    }

    const admin = await Admin.findById(id).select("email");

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    return res.status(200).json({ email: admin.email });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error });
  }
};

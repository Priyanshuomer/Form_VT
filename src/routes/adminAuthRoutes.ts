import { Router } from "express";
import { registerAdmin, loginAdmin, logoutAdmin, getAdminProfile } from "../controllers/Admin/adminAuthControllers";
import { verifyAdmin } from "../Middleware/authAdmin";

const router = Router();

// Register admin
// router.post("/register", registerAdmin);

// Login admin
router.post("/login", loginAdmin);

// Logout admin (protected)
router.post("/logout", verifyAdmin, logoutAdmin);

// Get admin profile (protected)
// router.get("/profile", verifyAdmin, getAdminProfile);  // cross 

export default router;

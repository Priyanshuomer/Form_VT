import { Router } from "express";
import { submitForm , getFormById } from "../controllers/Users/formController";

// import { validateForm } from "../../middlewares/validateForm";

const router = Router();

router.post("/submit", submitForm);
router.get("/view-form", getFormById);
// router.put("/update-form/:id", updateForm); // cross  

export default router;


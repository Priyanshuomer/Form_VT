import { Router } from "express";
import { submitForm , getFormById, updateForm} from "../controllers/Users/formController";

// import { validateForm } from "../../middlewares/validateForm";

const router = Router();

router.post("/submit", submitForm);
router.get("/view-form", getFormById);
router.put("/update-form/:id", updateForm);

export default router;

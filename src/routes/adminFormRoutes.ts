import { Router } from "express";
import {  getForms , getFormById} from "../controllers/Admin/adminFormControllers";

const router = Router();

router.get("/view-all/forms", getForms);

router.get("/view/form/:formId", getFormById);



// POST: Create or Update admin response
// router.post("/upsert/admin-response", upsertAdminResponse);

// GET: Get admin response for a specific form
// router.get("/view/admin-response/:formId", getAdminResponse);

// GET: Get all admin responses (optional)
// router.get("/view-all/admin-responses", getAllAdminResponses);


export default router;

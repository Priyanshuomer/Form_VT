import { Request, Response } from "express";
// import AdminResponse from "../../models/adminResponseModel";
import Form from "../../models/formModel";
// import { sendEmail } from "../../Utils/emailService";



// export const getForms = async (req: Request, res: Response) => {
//   try {
//     const { location, businessType, date, sort } = req.query;
//     let filter: any = {};

//     if (location) filter.location = location;
//     if (businessType) filter.businessType = businessType;
//     if (date) filter.date = { $eq: new Date(date as string) };

//     let query = Form.find(filter);

//     if (sort) {
//       const sortField = sort === "date" ? "date" : "createdAt";
//       query = query.sort({ [sortField]: 1 });
//     }

//     const forms = await query.exec();
//     res.render("admin", { forms });
//   } catch (err) {
//     res.status(500).send("Error fetching forms");
//   }
// };

// ✅ Upsert Admin Response





export const getForms = async (req: Request, res: Response) => {
  try {
   const responses = await Form.find();
    return res.status(200).json({ data: responses });
  } catch (err) {
    res.status(500).send("Error fetching forms");
  }
};

// ✅ Upsert Admin Response

export const getFormById = async (req: Request, res: Response) => {
  try {
    const { formId } = req.params;

    if (!formId) {
      return res.status(400).json({ message: "formId is required" });
    }

    // Check if the form exists
    const formExists = await Form.findById(formId);
    if (!formExists) {
      return res.status(404).json({ message: "Form not found" });
    }

     res.status(200).json({
      data: formExists
    });

  } catch (error) {
    console.error("Error upserting admin response:", error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};


// export const upsertAdminResponse = async (req: Request, res: Response) => {
//   try {
//     const { formId, response } = req.body;

//     if (!formId || !response) {
//       return res.status(400).json({ message: "formId and response are required" });
//     }

//     // Check if the form exists
//     const formExists = await Form.findById(formId);
//     if (!formExists) {
//       return res.status(404).json({ message: "Form not found" });
//     }

//     // Upsert admin response
//     const updatedResponse = await AdminResponse.findOneAndUpdate(
//       { form: formId },
//       { response, updatedAt: new Date() },
//       { upsert: true, new: true, setDefaultsOnInsert: true }
//     ).populate("Form");

//      res.status(200).json({
//       message: "Admin response saved successfully",
//       data: updatedResponse
//     });


//         await sendEmail(
//       formExists.email, // assuming Form has an 'email' field
//       "Admin Responded to Your Form",
//       `<p>Hello <b>${formExists.name}</b>,</p>
//        <p>The admin has responded to your form submission.</p>
//        <p><b>Admin Response:</b> ${response}</p>
//        <p>Thank you for using our service.</p>`
//     );

//   } catch (error) {
//     console.error("Error upserting admin response:", error);
//     return res.status(500).json({ message: "Internal server error", error });
//   }
// };

// ✅ Get Admin Response for a Form
// export const getAdminResponse = async (req: Request, res: Response) => {
//   try {
//     const { formId } = req.params;

//     const adminResponse = await AdminResponse.findOne({ form: formId }).populate("Form");
//     if (!adminResponse) {
//       return res.status(404).json({ message: "No admin response found for this form" });
//     }

//     return res.status(200).json({ data: adminResponse });
//   } catch (error) {
//     console.error("Error fetching admin response:", error);
//     return res.status(500).json({ message: "Internal server error", error });
//   }
// };

// ✅ Get All Admin Responses (optional)
// export const getAllAdminResponses = async (_req: Request, res: Response) => {
//   try {
//     const responses = await AdminResponse.find().populate("Form");
//     return res.status(200).json({ data: responses });
//   } catch (error) {
//     console.error("Error fetching all responses:", error);
//     return res.status(500).json({ message: "Internal server error", error });
//   }
// };

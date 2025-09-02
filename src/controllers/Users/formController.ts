import { Request, Response } from "express";
import Form from "../../models/formModel";
import { sendEmail } from "../../Utils/emailService";


// ✅ Generate allowed time slots dynamically (00:00 to 23:30)
const allowedTimeSlots: string[] = [];
for (let h = 0; h < 24; h++) {
  for (let m of [0, 30]) {
    const hour = h.toString().padStart(2, "0");
    const minute = m.toString().padStart(2, "0");
    allowedTimeSlots.push(`${hour}:${minute}`);
  }
}

export const submitForm = async (req: Request, res: Response) => {
  try {
    const { name, email, mobile, businessType, description, location, date, time } = req.body;

    // ✅ Validate mandatory fields
    if (!name || !email || !mobile || (date && !time) || (!date && time)) {
      return res.status(400).json({ error: "Name, Email and Mobile are required!" });
    }

    // ✅ Validate date (must be after today)
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate <= today) {
      return res.status(400).json({ error: "Meeting date must be after today." });
    }

    // ✅ Validate time slot
    if (!allowedTimeSlots.includes(time)) {
      return res.status(400).json({ error: "Invalid time slot. Must be a 30-min interval between 00:00 and 23:30." });
    }

    // ✅ Check if email already submitted
    const existingForm = await Form.findOne({ email: email.trim().toLowerCase() });
    if (existingForm) {
      return res.status(409).json({ error: "A form with this email has already been submitted." });
    }

    // ✅ Check if time slot is already booked for the same date
    const conflict = await Form.findOne({ meetingDate: selectedDate, meetingTime: time });
    if (conflict) {
      return res.status(409).json({ error: "This time slot is already booked. Please choose another slot." });
    }

    // ✅ Create and save new form
    const newForm = new Form({
      name,
      email: email.trim().toLowerCase(),
      mobile,
      businessType,
      description,
      location,
      meetingDate: selectedDate,
      meetingTime: time,
      meetingHappened: false,
    });

    const savedForm = await newForm.save();

    // ✅ Send confirmation email (optional)
    await sendEmail(
      email,
      "New Form Submission",
      `<p>User <b>${name}</b> submitted a form:</p>
       <p>Email: ${email}</p>
       <p>Meeting Scheduled on: ${date} at ${time}</p>`
    );

    return res.status(201).json({
      message: "Form submitted successfully!",
      form: savedForm,
    });

  } catch (err: any) {
    console.error("Error saving form:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};



export const getFormById = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({ error: "Form ID is required" });
    }

    // ✅ Fetch form by ID
    const form = await Form.findById(id);

    if (!form) {
      return res.status(404).json({ message: "Form not found" });
    }

    return res.status(200).json({
      message: "Form fetched successfully",
      form,
    });

  } catch (err: any) {
    console.error("Error fetching form by ID:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};





// export const updateForm = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const { name, email, mobile, businessType, description, location, date } = req.body;

//     // ✅ Check if form exists
//     const form = await Form.findById(id);
//     if (!form) {
//       return res.status(404).json({ error: "Form not found" });
//     }

//     // ✅ Validate fields if provided
//     if (name && name.trim() === "") {
//       return res.status(400).json({ error: "Name cannot be empty" });
//     }
//     if (email && email.trim() === "") {
//       return res.status(400).json({ error: "Email cannot be empty" });
//     }
//     if (mobile && mobile.trim() === "") {
//       return res.status(400).json({ error: "Mobile cannot be empty" });
//     }

//     // ✅ Validate date (must be after today)
//     if (date) {
//       const selectedDate = new Date(date);
//       const today = new Date();
//       today.setHours(0, 0, 0, 0);
//       if (selectedDate <= today) {
//         return res.status(400).json({ error: "Date must be after today." });
//       }
//     }

//     // ✅ Update fields
//     if (name) form.name = name;
//     if (email) form.email = email.trim().toLowerCase();
//     if (mobile) form.mobile = mobile;
//     if (businessType) form.businessType = businessType;
//     if (description) form.description = description;
//     if (location) form.location = location;
//     if (date) form.meetingDate = new Date(date);

    
//     const updatedForm = await form.save();

//      res.status(200).json({
//       message: "Form updated successfully",
//       form: updatedForm,
//     });



//         await sendEmail(
//       email,
//       "Form Updated Successfully",
//       `<p>Hello <b>${name}</b>,</p>
//        <p>Your form has been updated successfully with the following details:</p>
//        <p><b>Name:</b> ${form.name}</p>
//        <p><b>Email:</b> ${form.email}</p>
//        <p><b>Message:</b> Your Form has been Updated .......</p>
//        <p>Thank you for updating your details.</p>`
//     );


   

//   } catch (err: any) {
//     console.error("Error updating form:", err);
//     return res.status(500).json({ error: "Internal Server Error" });
//   }
// };

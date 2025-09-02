import { Schema, model, Document } from "mongoose";

interface IForm extends Document {
  name: string;
  email: string;
  mobile: string;
  businessType?: string;
  description?: string;
  location?: string;
  meetingDate?: Date;
  meetingTime?: string; // New field for time slot
  meetingHappened?: boolean; // New field to track meeting status
  createdAt: Date;
  updatedAt: Date;
}

// ✅ Generate 48 slots (every 30 mins from 00:00 to 23:30)
const allowedTimeSlots: string[] = [];
for (let h = 0; h < 24; h++) {
  for (let m of [0, 30]) {
    const hour = h.toString().padStart(2, "0");
    const minute = m.toString().padStart(2, "0");
    allowedTimeSlots.push(`${hour}:${minute}`);
  }
}

const formSchema = new Schema<IForm>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  mobile: { type: String, required: true },
  businessType: { type: String },
  description: { type: String },
  location: { type: String },

  meetingDate: {
    type: Date,
    validate: {
      validator: (value: Date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0); // ignore time, only compare date
        return value > today;
      },
      message: "Meeting date must be after today",
    },
  },

  meetingTime: {
    type: String,
    validate: {
      validator: (value: string) => allowedTimeSlots.includes(value),
      message: "Invalid time slot. Choose a valid 30-min slot between 00:00 and 23:30",
    },
  },

  meetingHappened: {
    type: Boolean,
    default: false,
  },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default model<IForm>("Form", formSchema);

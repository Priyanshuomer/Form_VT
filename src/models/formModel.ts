import { Schema, model, Document } from "mongoose";

interface IForm extends Document {
  name: string;
  email: string;
  mobile: string;
  businessType?: string;
  description?: string;
  location?: string;
  meetingDate?: Date;
  createdAt: Date;
  updatedAt: Date;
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
        return value > today;
      },
      message: "Date must be after today",
    },
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default model<IForm>("Form", formSchema);

import { Schema, model, Document } from "mongoose";
import { ObjectId } from "mongodb";

interface IAdminResponse extends Document {
  form: ObjectId;       // Reference to Form model
  response: string;     // Or could be any type if JSON
  updatedAt: Date;
}

const adminResponseSchema = new Schema<IAdminResponse>(
  {
    form: { type: Schema.Types.ObjectId, ref: "Form", required: true, unique: true },
    response: { type: String, required: true }
  },
  {
    timestamps: { updatedAt: true, createdAt: false }
  }
);

const AdminResponse = model<IAdminResponse>("AdminResponse", adminResponseSchema);
export default AdminResponse;

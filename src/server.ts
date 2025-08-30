import express, { Application, Request, Response } from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import adminAuthRoutes from "./routes/adminAuthRoutes";
import adminFormRoutes from "./routes/adminFormRoutes";
import userFormRoutes from "./routes/userFormRoutes";
import { verifyAdmin } from "./Middleware/authAdmin";
import connectDB from "./config/db";



dotenv.config();

connectDB();

const app: Application = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(bodyParser.json());

// Default Route
app.get("/", (req: Request, res: Response) => {
  res.send("Port Is Running!");
});

// Admin Routes
app.use("/api/own-admin", adminAuthRoutes);

app.use("/api/user",userFormRoutes);

app.use("/api/own-admin",verifyAdmin,adminFormRoutes);

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

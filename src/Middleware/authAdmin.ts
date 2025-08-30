import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET || "supersecretkey";

export interface AuthRequest extends Request {
  adminEmail?: string;
  token?: string;
}

export const verifyAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers["authorization"];

    if (!authHeader) {
      return res.status(401).json({ message: "Authorization header missing" });
    }

    const token = authHeader && authHeader.startsWith("Bearer ")
  ? authHeader.split(" ")[1]
  : null;// Extract token after "Bearer"

  // console.log("Extracted Token:", token); // Debug log

    if (!token) {
      return res.status(401).json({ message: "Token missing" });
    }

    const decoded = jwt.verify(token, SECRET_KEY) as { email: string };

    req.adminEmail = decoded.email; // Attach email to request
    req.token = token;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token", error });
  }
};

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import taskRouter from "./routes/task.route.js";
import boardRouter from "./routes/board.route.js";

dotenv.config();

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  process.env.CLIENT_URL,
];

// CORS MUST BE FIRST
app.use(
  cors({
    origin: allowedOrigins,
  })
);

// THEN JSON PARSER
app.use(express.json());

connectDB();

// ROUTES
app.use("/", taskRouter);
app.use("/", boardRouter);

// START SERVER
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

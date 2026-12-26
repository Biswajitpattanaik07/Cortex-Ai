import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";
import router from "./routes/agent.route.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(express.json());

const port = process.env.PORT || 8003;

// Start connecting to the database right away
const dbReady = Promise.resolve(connectDB());
dbReady.catch((err) => console.error("DB connection failed:", err));

// Quick check that does not need the database (good for Render health checks)
app.get("/health", (req, res) => res.json({ status: "ok" }));

// Every other request waits until the database is connected
app.use(async (req, res, next) => {
  try {
    await dbReady;
    next();
  } catch (err) {
    next(err);
  }
});

// Serve generated PDF files from the temp folder
app.use("/files", express.static(path.join(__dirname, "temp")));

app.use("/", router);

app.use((err, req, res, next) => {
  console.error(err);

  if (err.status) {
    return res.status(err.status).json(err.data);
  }

  return res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

app.listen(port, () => {
  console.log(`agent service running on ${port}`);
});

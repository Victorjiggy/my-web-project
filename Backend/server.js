import express from "express";
import path from "path";
import cors from "cors";
import { fileURLToPath } from "url";
import { exec } from "child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// AUTO build frontend if dist does not exist
const frontendDist = path.join(__dirname, "../frontend/dist");

import fs from "fs";
if (!fs.existsSync(frontendDist)) {
  console.log("Building frontend...");
  exec("npm run build", { cwd: path.join(__dirname, "../frontend") }, (err, stdout, stderr) => {
    if (err) console.error(err);
    else console.log(stdout);
  });
}

// Serve frontend
app.use(express.static(frontendDist));

// React SPA fallback
app.use((req, res) => {
  res.sendFile(path.join(frontendDist, "index.html"));
});

// Example API route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from backend!" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

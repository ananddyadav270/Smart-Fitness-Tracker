import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock API for progress tracking
  let userProgress = [
    { date: "2024-03-01", weight: 75, pushups: 20 },
    { date: "2024-03-05", weight: 74.5, pushups: 25 },
    { date: "2024-03-10", weight: 74, pushups: 30 },
  ];

  app.get("/api/progress", (req, res) => {
    res.json(userProgress);
  });

  app.post("/api/progress", (req, res) => {
    const newEntry = req.body;
    userProgress.push({ ...newEntry, date: new Date().toISOString().split('T')[0] });
    res.status(201).json(newEntry);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

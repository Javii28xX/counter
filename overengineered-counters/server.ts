import express from "express";
import path from "path";
import { promises as fs } from "fs";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;
  app.use(express.json());

  // Database setup
  const DATA_FILE = path.join(process.cwd(), "global_counters.json");
  
  async function readData() {
    try {
      const data = await fs.readFile(DATA_FILE, "utf-8");
      return JSON.parse(data);
    } catch {
      return { lovely: 0, however: 0 };
    }
  }

  async function writeData(data: { lovely: number; however: number }) {
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
  }

  // API Routes
  app.get("/api/counters", async (req, res) => {
    const data = await readData();
    res.json(data);
  });

  app.post("/api/counters/lovely/:action", async (req, res) => {
    const { action } = req.params;
    const data = await readData();
    if (action === "inc") data.lovely++;
    else if (action === "dec") data.lovely--;
    await writeData(data);
    res.json(data);
  });

  app.post("/api/counters/however/:action", async (req, res) => {
    const { action } = req.params;
    const data = await readData();
    if (action === "inc") data.however++;
    else if (action === "dec") data.however--;
    await writeData(data);
    res.json(data);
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

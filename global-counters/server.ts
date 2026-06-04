import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

// Global in-memory state
let counters = {
  lovely: 0,
  however: 0
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API constraints
  app.get("/api/counters", (req, res) => {
    res.json(counters);
  });

  app.post("/api/counters/:type/increase", (req, res) => {
    const { type } = req.params;
    if (type === 'lovely') {
      counters.lovely += 1;
    } else if (type === 'however') {
      counters.however += 1;
    }
    res.json(counters);
  });

  app.post("/api/counters/:type/decrease", (req, res) => {
    const { type } = req.params;
    if (type === 'lovely') {
      counters.lovely -= 1;
    } else if (type === 'however') {
      counters.however -= 1;
    }
    res.json(counters);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

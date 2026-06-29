import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const dbPath = path.join(process.cwd(), "data", "db.json");

// Ensure the db.json file exists and is readable
function readDb() {
  try {
    if (!fs.existsSync(dbPath)) {
      // Return a basic structure if file doesn't exist (should not happen since we created it)
      return { farming_tips: [], market_prices: [] };
    }
    const data = fs.readFileSync(dbPath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading database:", error);
    return { farming_tips: [], market_prices: [] };
  }
}

function writeDb(data: any) {
  try {
    // Ensure parent directory exists
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error writing database:", error);
    return false;
  }
}

// Generate a random ID
function generateId() {
  return Math.random().toString(36).substring(2, 11);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for body parsing
  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Get approved farming tips
  app.get("/api/farming_tips", (req, res) => {
    const db = readDb();
    const approvedTips = db.farming_tips.filter((tip: any) => tip.approved);
    res.json(approvedTips);
  });

  // Submit a farming tip
  app.post("/api/farming_tips", (req, res) => {
    const { contributor_name, region, title, body, category } = req.body;

    if (!region || !title || !body || !category) {
      return res.status(400).json({ error: "Missing required fields (region, title, body, category)" });
    }

    const db = readDb();
    const newTip = {
      id: "tip-" + generateId(),
      created_at: new Date().toISOString(),
      contributor_name: contributor_name || "Anonymous",
      region,
      title,
      body,
      category,
      approved: false, // Moderation required
    };

    db.farming_tips.push(newTip);
    writeDb(db);

    res.status(201).json({ message: "Tip submitted successfully for moderation", tip: newTip });
  });

  // Get approved market prices
  app.get("/api/market_prices", (req, res) => {
    const db = readDb();
    const approvedPrices = db.market_prices.filter((price: any) => price.approved);
    res.json(approvedPrices);
  });

  // Submit a market price report
  app.post("/api/market_prices", (req, res) => {
    const { region, grade, price_per_kg, reported_date, notes } = req.body;

    if (!region || !grade || !price_per_kg || !reported_date) {
      return res.status(400).json({ error: "Missing required fields (region, grade, price_per_kg, reported_date)" });
    }

    const numericPrice = Number(price_per_kg);
    if (isNaN(numericPrice) || numericPrice <= 0) {
      return res.status(400).json({ error: "Price must be a positive number" });
    }

    const db = readDb();
    const newPrice = {
      id: "price-" + generateId(),
      created_at: new Date().toISOString(),
      region,
      grade,
      price_per_kg: numericPrice,
      reported_date,
      notes: notes || "",
      approved: false, // Moderation required
    };

    db.market_prices.push(newPrice);
    writeDb(db);

    res.status(201).json({ message: "Market price submitted successfully for moderation", price: newPrice });
  });

  // Simple admin auth endpoint
  app.post("/api/admin/verify", (req, res) => {
    const { password } = req.body;
    if (password === "cardamom2026") {
      res.json({ authenticated: true });
    } else {
      res.status(401).json({ authenticated: false, error: "Incorrect password" });
    }
  });

  // Get pending items for admin
  app.get("/api/admin/pending", (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader !== "cardamom2026") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const db = readDb();
    const pendingTips = db.farming_tips.filter((tip: any) => !tip.approved);
    const pendingPrices = db.market_prices.filter((price: any) => !price.approved);

    res.json({
      farming_tips: pendingTips,
      market_prices: pendingPrices,
    });
  });

  // Approve a pending item
  app.post("/api/admin/approve", (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader !== "cardamom2026") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { id, type } = req.body; // type is 'tip' or 'price'
    if (!id || !type) {
      return res.status(400).json({ error: "Missing required fields (id, type)" });
    }

    const db = readDb();
    let found = false;

    if (type === "tip") {
      const idx = db.farming_tips.findIndex((tip: any) => tip.id === id);
      if (idx !== -1) {
        db.farming_tips[idx].approved = true;
        found = true;
      }
    } else if (type === "price") {
      const idx = db.market_prices.findIndex((price: any) => price.id === id);
      if (idx !== -1) {
        db.market_prices[idx].approved = true;
        found = true;
      }
    }

    if (!found) {
      return res.status(404).json({ error: "Item not found" });
    }

    writeDb(db);
    res.json({ message: "Item approved successfully" });
  });

  // Reject/delete an item (works for both pending and approved)
  app.post("/api/admin/delete", (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader !== "cardamom2026") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { id, type } = req.body;
    if (!id || !type) {
      return res.status(400).json({ error: "Missing required fields (id, type)" });
    }

    const db = readDb();
    let initialLength = 0;
    let finalLength = 0;

    if (type === "tip") {
      initialLength = db.farming_tips.length;
      db.farming_tips = db.farming_tips.filter((tip: any) => tip.id !== id);
      finalLength = db.farming_tips.length;
    } else if (type === "price") {
      initialLength = db.market_prices.length;
      db.market_prices = db.market_prices.filter((price: any) => price.id !== id);
      finalLength = db.market_prices.length;
    }

    if (initialLength === finalLength) {
      return res.status(404).json({ error: "Item not found" });
    }

    writeDb(db);
    res.json({ message: "Item rejected/deleted successfully" });
  });

  // Serve static assets / Vite middleware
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();

import express from "express";
import { checkout } from "./checkout.js";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.post("/checkout", async (req, res) => {
  try {
    const result = await checkout(req.body ?? {});
    res.json(result);
  } catch (err) {
    // Pool exhaustion / acquire timeout lands here → 503, counts as an error.
    const exhausted = /timeout|pool/i.test(String(err?.message));
    res.status(exhausted ? 503 : 500).json({ error: err.message });
  }
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`payments listening on ${port}`));

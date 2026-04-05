import express from "express";
import dotenv from "dotenv";
import { getDiscordProfile } from "./lib/discord-profile.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("public"));

app.get("/api/user/:id", async (req, res) => {
  try {
    const result = await getDiscordProfile(req.params.id, process.env.TOKEN);
    res.status(result.status).json(result.body);
  } catch (error) {
    res.status(500).json({ error: "Error del servidor" });
  }
});

app.listen(port, () => {
  console.log(`web running: http://localhost:${port}`);
});

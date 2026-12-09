import { randomBytes } from "node:crypto";
import authRoutes from "./routes/auth.js";
import express from "express";
import helmet from "helmet";

import watchlistRoutes from "./routes/watchlist.js";

process.env.JWT_SECRET ||= randomBytes(32).toString("hex");

const PORT = process.env.PORT;
const app = express();

app.use(helmet());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Family Movie Watchlist API");
});

app.use("/api/auth", authRoutes);
app.use("/api/watchlist", watchlistRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}...`);
});

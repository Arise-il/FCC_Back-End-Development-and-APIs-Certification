import { Router } from "express";
import { authenticate } from "../middleware/authenticate.js";
import { authorizeModification } from "../middleware/authorize.js";
import { addMovie, deleteMovie, getWatchlist, updateMovie } from "../utils/db.js";

const router = Router();
router.use(authenticate);

router.get("/:userId", (req, res) => {
  const movies = getWatchlist(Number(req.params.userId));
  if (!movies) return res.status(404).json({ error: "User not found." });
  res.json(movies);
});

router.post("/:userId/movies", authorizeModification, (req, res) => {
  const { title, genre } = req.body || {};
  if (typeof title !== "string" || !title.trim() || typeof genre !== "string" || !genre.trim()) {
    return res.status(400).json({ error: "Title and genre are required." });
  }

  const movie = addMovie(Number(req.params.userId), { title, genre });
  if (!movie) return res.status(404).json({ error: "User not found." });
  res.status(201).json(movie);
});

router.put("/:userId/movies/:movieId", authorizeModification, (req, res) => {
  const updates = {};
  for (const field of ["title", "genre", "watched"]) {
    const value = req.body?.[field];
    if (value === undefined) continue;
    const valid = field === "watched" ? typeof value === "boolean" : typeof value === "string" && value.trim();
    if (!valid) return res.status(400).json({ error: `Invalid ${field}.` });
    updates[field] = value;
  }
  if (!Object.keys(updates).length) {
    return res.status(400).json({ error: "Provide a movie field to update." });
  }

  const movie = updateMovie(Number(req.params.userId), Number(req.params.movieId), updates);
  if (!movie) return res.status(404).json({ error: "Movie not found." });
  res.json(movie);
});

router.delete("/:userId/movies/:movieId", authorizeModification, (req, res) => {
  const removed = deleteMovie(Number(req.params.userId), Number(req.params.movieId));
  if (!removed) return res.status(404).json({ error: "Movie not found." });
  res.json({ message: "Movie removed." });
});

export default router;

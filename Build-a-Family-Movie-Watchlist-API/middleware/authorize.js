export function authorizeModification(req, res, next) {
  const { id, role } = req.user;
  if (role === "parent" || (role === "child" && String(id) === req.params.userId)) {
    return next();
  }
  return res.status(403).json({ error: "Access denied" });
}

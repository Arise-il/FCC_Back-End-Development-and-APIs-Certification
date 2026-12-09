import jwt from "jsonwebtoken";

export function authenticate(req, res, next) {
  const header = req.headers.authorization || "";
  const bearer = /^Bearer[ \t]+(.+)$/i.exec(header);
  if (!bearer) {
    return res.status(401).json({ error: "No token provided." });
  }

  try {
    req.user = jwt.verify(bearer[1], process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  } catch {
    return res.status(401).json({ error: "Invalid or expired token." });
  }
  next();
}

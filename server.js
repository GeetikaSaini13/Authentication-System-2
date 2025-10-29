import express from "express";
import jwt from "jsonwebtoken";
import cors from "cors";
import bodyParser from "body-parser";
import { verifyToken } from "./middleware/authMiddleware.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Dummy user (hardcoded)
const user = {
  id: 1,
  username: "testuser",
  password: "password123"
};

// Login route (generate JWT)
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === user.username && password === user.password) {
    const token = jwt.sign({ id: user.id, username: user.username }, "secretkey", { expiresIn: "1h" });
    return res.status(200).json({ token });
  } else {
    return res.status(401).json({ message: "Invalid credentials" });
  }
});

// Protected route
app.get("/protected", verifyToken, (req, res) => {
  res.status(200).json({
    message: "Access granted to protected route",
    user: req.user
  });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));

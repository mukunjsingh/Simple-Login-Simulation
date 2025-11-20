import express from "express";

const app = express();
app.use(express.json());

// Hardcoded fake user
const user = {
  username: "admin",
  password: "1234"
};

// Login route
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === user.username && password === user.password) {
    return res.json({
      success: true,
      message: "Login successful!"
    });
  }

  return res.json({
    success: false,
    message: "Invalid credentials"
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

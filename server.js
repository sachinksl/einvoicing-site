// server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (HTML/CSS/JS) from /public
app.use(express.static(path.join(__dirname, "public")));

// Optional health check (useful for cloud deploys)
app.get("/health", (_req, res) => res.status(200).send("ok"));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

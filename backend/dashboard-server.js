
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5001;

const frontendPath = path.join(__dirname, "../frontend");

// Dashboard homepage
app.get("/", (req, res) => {
    res.sendFile(path.join(frontendPath, "dashboard.html"));
});

app.get("/dashboard.html", (req, res) => {
    res.sendFile(path.join(frontendPath, "dashboard.html"));
});

// Dashboard CSS
app.get("/css/dashboard.css", (req, res) => {
    res.sendFile(path.join(frontendPath, "css/dashboard.css"));
});

// Dashboard JavaScript
app.get("/js/dashboard.js", (req, res) => {
    res.sendFile(path.join(frontendPath, "js/dashboard.js"));
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Admin Dashboard running on port ${PORT}`);
    console.log(`Dashboard: http://localhost:${PORT}`);
});

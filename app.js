const express = require("express");
const path = require("path");
const helmet = require("helmet");

const app = express();
const authRoutes = require("./routes/authRoutes");


// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static Files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/", require("./routes"));
app.use("/auth", authRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).send("Page Not Found");
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send("Internal Server Error");
});

module.exports = app;
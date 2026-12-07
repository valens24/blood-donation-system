
// ==========================================
// BLOOD DONATION SYSTEM
// MAIN BACKEND SERVER
// ==========================================

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// Load environment variables
dotenv.config();

// Import models
const Donor = require("./models/Donor");
const BloodRequest = require("./models/BloodRequest");

// Import routes
const donorRoutes = require("./routes/donorRoutes");
const requestRoutes = require("./routes/requestRoutes");

// Initialize Express
const app = express();

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==========================================
// PUBLIC WEBSITE
// ==========================================

const frontendPath = path.join(__dirname, "../frontend");

// Prevent dashboard from opening on port 5000
app.get("/dashboard.html", (req, res) => {
    res.status(404).send(
        "Admin dashboard is available at http://localhost:5001"
    );
});

// Serve public frontend files
app.use(express.static(frontendPath));

// ==========================================
// API ROUTES
// ==========================================

app.use("/api/donors", donorRoutes);
app.use("/api/requests", requestRoutes);

// ==========================================
// HEALTH CHECK
// ==========================================

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Blood Donation System backend is running",
        database: mongoose.connection.readyState === 1
            ? "Connected"
            : "Disconnected"
    });
});

// ==========================================
// DASHBOARD STATISTICS API
// ==========================================

app.get("/api/stats", async (req, res) => {
    try {
        const totalDonors = await Donor.countDocuments();

        const totalRequests = await BloodRequest.countDocuments();

        const pendingRequests = await BloodRequest.countDocuments({
            status: "Pending"
        });

        const fulfilledRequests = await BloodRequest.countDocuments({
            status: "Fulfilled"
        });

        res.status(200).json({
            success: true,
            stats: {
                totalDonors,
                totalRequests,
                pendingRequests,
                fulfilledRequests
            }
        });

    } catch (error) {
        console.error("Statistics error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to retrieve dashboard statistics"
        });
    }
});

// ==========================================
// PUBLIC HOMEPAGE
// ==========================================

app.get("/", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});

// ==========================================
// API 404 HANDLER
// ==========================================

app.use("/api", (req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
});

// ==========================================
// DATABASE CONNECTION AND SERVER START
// ==========================================

const PORT = process.env.PORT || 5000;

const MONGODB_URI = process.env.MONGODB_URI ||
    "mongodb://localhost:27017/blood_donation_db";

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(PORT, "0.0.0.0", () => {
            console.log("Blood Donation System running successfully!");
            console.log(`Public Website: http://localhost:${PORT}`);
            console.log(`API Health: http://localhost:${PORT}/api/health`);
            console.log("Admin Dashboard: http://localhost:5001");
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    });

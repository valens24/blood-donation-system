
const express = require("express");
const router = express.Router();
const Donor = require("../models/Donor");

// GET ALL DONORS OR FILTER BY BLOOD GROUP
router.get("/", async (req, res) => {
    try {
        const filter = {};

        if (req.query.bloodGroup) {
            filter.bloodGroup = req.query.bloodGroup;
        }

        const donors = await Donor.find(filter).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: donors.length,
            donors
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to retrieve donors"
        });
    }
});

// REGISTER A DONOR
router.post("/", async (req, res) => {
    try {
        const { name, phone, email, bloodGroup, location } = req.body;

        if (!name || !phone || !bloodGroup || !location) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required donor information"
            });
        }

        const donor = await Donor.create({
            name,
            phone,
            email,
            bloodGroup,
            location
        });

        res.status(201).json({
            success: true,
            message: "Donor registered successfully",
            donor
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: "Donor registration failed"
        });
    }
});

// DELETE A DONOR
router.delete("/:id", async (req, res) => {
    try {
        const donor = await Donor.findByIdAndDelete(req.params.id);

        if (!donor) {
            return res.status(404).json({
                success: false,
                message: "Donor not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Donor deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid donor ID"
        });
    }
});

module.exports = router;

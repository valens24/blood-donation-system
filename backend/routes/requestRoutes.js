
const express = require("express");
const router = express.Router();
const BloodRequest = require("../models/BloodRequest");

// GET ALL BLOOD REQUESTS
router.get("/", async (req, res) => {
    try {
        const requests = await BloodRequest.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: requests.length,
            requests
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to retrieve blood requests"
        });
    }
});

// CREATE A BLOOD REQUEST
router.post("/", async (req, res) => {
    try {
        const {
            patientName,
            hospital,
            bloodGroup,
            units,
            contact,
            location,
            urgency
        } = req.body;

        if (
            !patientName ||
            !hospital ||
            !bloodGroup ||
            !units ||
            !contact ||
            !location
        ) {
            return res.status(400).json({
                success: false,
                message: "Please complete all required fields"
            });
        }

        const request = await BloodRequest.create({
            patientName,
            hospital,
            bloodGroup,
            units,
            contact,
            location,
            urgency
        });

        res.status(201).json({
            success: true,
            message: "Blood request submitted successfully",
            request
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
            message: "Unable to submit blood request"
        });
    }
});

// UPDATE REQUEST STATUS
router.patch("/:id/status", async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Pending", "Fulfilled"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid request status"
            });
        }

        const request = await BloodRequest.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Blood request not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Request status updated",
            request
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Unable to update request status"
        });
    }
});

// DELETE A BLOOD REQUEST
router.delete("/:id", async (req, res) => {
    try {
        const request = await BloodRequest.findByIdAndDelete(req.params.id);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Blood request not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Blood request deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid request ID"
        });
    }
});

module.exports = router;


const mongoose = require("mongoose");

const bloodRequestSchema = new mongoose.Schema({
    patientName: {
        type: String,
        required: [true, "Patient name is required"],
        trim: true,
        maxlength: 100
    },

    hospital: {
        type: String,
        required: [true, "Hospital name is required"],
        trim: true,
        maxlength: 150
    },

    bloodGroup: {
        type: String,
        required: [true, "Blood group is required"],
        enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
    },

    units: {
        type: Number,
        required: [true, "Number of units is required"],
        min: 1,
        max: 20
    },

    contact: {
        type: String,
        required: [true, "Contact number is required"],
        trim: true,
        maxlength: 25
    },

    location: {
        type: String,
        required: [true, "Location is required"],
        trim: true,
        maxlength: 150
    },

    urgency: {
        type: String,
        enum: ["Normal", "Urgent", "Emergency"],
        default: "Normal"
    },

    status: {
        type: String,
        enum: ["Pending", "Fulfilled"],
        default: "Pending"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("BloodRequest", bloodRequestSchema);

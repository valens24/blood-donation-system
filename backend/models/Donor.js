
const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Full name is required"],
        trim: true,
        minlength: 2,
        maxlength: 100
    },

    phone: {
        type: String,
        required: [true, "Phone number is required"],
        trim: true,
        maxlength: 25
    },

    email: {
        type: String,
        trim: true,
        lowercase: true,
        default: "",
        maxlength: 120
    },

    bloodGroup: {
        type: String,
        required: [true, "Blood group is required"],
        enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
    },

    location: {
        type: String,
        required: [true, "Location is required"],
        trim: true,
        maxlength: 150
    },

    availability: {
        type: String,
        enum: ["Available", "Unavailable"],
        default: "Available"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Donor", donorSchema);

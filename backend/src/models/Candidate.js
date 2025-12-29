const mongoose = require("mongoose");

const DocumentSchema = new mongoose.Schema({
    fileName: String,
    fileType: String,
    filePath: String,
});

const CandidateSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    dob: { type: Date, required: true },

    residentialAddress: { type: String, required: true },
    permanentAddress: { type: String },

    documents: {
        type: [DocumentSchema],
        validate: [v => v.length >= 2, "Minimum two documents required"],
    },
}, { timestamps: true });

module.exports = mongoose.model("Candidate", CandidateSchema);
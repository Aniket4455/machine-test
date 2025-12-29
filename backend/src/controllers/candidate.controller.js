const Candidate = require("../models/Candidate");
const response = require("../utils/response");

exports.createCandidate = async(req, res) => {
    try {
        console.log("BODY:", req.body);
        console.log("FILES:", req.files);

        const documents = req.files.map(file => ({
            fileName: file.originalname,
            fileType: file.mimetype,
            filePath: file.path,
        }));

        const candidate = await Candidate.create({
            ...req.body,
            documents,
        });

        response.success(res, candidate, "Form submitted successfully");
    } catch (err) {
        response.error(res, err.message);
    }
};
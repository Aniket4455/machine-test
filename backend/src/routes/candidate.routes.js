const router = require("express").Router();
const upload = require("../middleware/upload.middleware");
const validate = require("../middleware/validate.middleware");
const { createCandidate } = require("../controllers/candidate.controller");

router.post("/", upload.array("documents", 5), validate, createCandidate);

module.exports = router;
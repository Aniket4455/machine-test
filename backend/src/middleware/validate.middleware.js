module.exports = (req, res, next) => {
    const { email, phone } = req.body;

    if (!email || !phone) {
        return res.status(400).json({ message: "Invalid input" });
    }

    next();
};
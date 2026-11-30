const User = require("../models/user")

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ success: false, message: "User already exists" });
        }

        const user = new User({ name, email, password });
        await user.save();
        res.status(200).json({ success: true, message: "Registered successfully", data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: "Registration failed", error });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const user = await User.findOne({ email });
        if (!user || user.password !== password) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        res.status(200).json({ success: true, message: "Login successful", data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: "Login failed", error });
    }
};

module.exports = { registerUser, loginUser };

const User = require("../models/User");

async function createUser(req, res) {
    try {
        const { username, email, password } = req.body;
        const userExists = await User.exists({ email: email });
        if (userExists) {
            return req.status(400).json({ message: 'User with that email already exists.' });
        }
        const newUser = await User.create({ username, email, password });
        res.status(201).json({ message: 'User created successfully', user: newUser });
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(400).json({ error: "Failed to create user.", details: error.message });
    }
}

async function userLogin(req, res) {
    try {
        // Example usage in a login route
        const user = await User.findOne({ email: req.body.email });

        if (!user) {
            return res.status(400).json({ message: "Incorrect email or password" });
        }

        const correctPw = await user.isCorrectPassword(req.body.password);

        if (!correctPw) {
            return res.status(400).json({ message: "Incorrect email or password" });
        }

        // If both are true, the user is authenticated!
    } catch (error) {
        console.error("Authentication error:", error);
        res.status(400).json({ error: "Failed to authenticate user.", details: error.message });
    }
}

module.exports = {
    createUser,
    userLogin
};
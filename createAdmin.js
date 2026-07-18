const mongoose = require("mongoose");
const User = require("./models/user.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/aitg";

async function createAdmin() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("Connected to DB");

        const existingUser = await User.findOne({ username: "yash" });
        if (existingUser) {
            console.log("User 'yash' already exists. Updating role to admin...");
            existingUser.role = "admin";
            await existingUser.save();
            console.log("Role updated successfully.");
        } else {
            const adminUser = new User({
                email: "yash@example.com",
                username: "yash",
                role: "admin"
            });
            const registeredUser = await User.register(adminUser, "yash@117");
            console.log("Admin user 'yash' created successfully!");
        }
    } catch (err) {
        console.error("Error:", err);
    } finally {
        mongoose.disconnect();
    }
}

createAdmin();

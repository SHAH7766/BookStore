import User from "../Models/User.js";

export const AddUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const newUser = new User({
            name,
            email,
            password,
        });
        await newUser.save();
        res.status(201).json({ message: "User added successfully", newUser });
    } catch (error) {
        res.status(500).json({ message: "Failed to add user", error: error.message });
    }
};

export const GetUsers = async (req, res) => {
    try {
        const users = await User.find().populate("books", "title author isbn").sort({ createdAt: -1 });
        res.status(200).json({ message: "Users retrieved successfully", users });
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve users", error: error.message });
    }
};

export const GetUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id).populate("books", "title author isbn");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User retrieved successfully", user });
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve user", error: error.message });
    }
};

export const UpdateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, password } = req.body;
        const updatedUser = await User.findByIdAndUpdate(
            id,
            { name, email, password },
            { new: true }
        );
        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User updated successfully", updatedUser });
    } catch (error) {
        res.status(500).json({ message: "Failed to update user", error: error.message });
    }
};

export const DeleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User deleted successfully", deletedUser });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete user", error: error.message });
    }
};


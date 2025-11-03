import MERNUser from "../models/userModel.js";

const getUsers = async (req, res) => {
  try {
    const users = await MERNUser.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await MERNUser.findById(id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const saveUser = async (req, res) => {
  const { name, email, city } = req.body;
  const newUser = new MERNUser({ name, email, city });
  try {
    const insertedUser = await newUser.save();
    res.status(201).json({ insertedUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const update = await MERNUser.updateOne({ _id: id }, { $set: req.body });
    const find = await MERNUser.findById(id);
    res.status(200).json({ update, find });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const deleteUser = await MERNUser.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "Userdeleted successfully", deleteUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getUsers, getUserById, saveUser, updateUser, deleteUser };

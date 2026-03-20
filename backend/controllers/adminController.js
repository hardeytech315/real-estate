import User from "../models/User.js";

export const getUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

export const createAdmin = async (req, res) => {
  const { name, email, password } = req.body;

  const admin = await User.create({
    name,
    email,
    password,
    role: "admin"
  });

  res.status(201).json(admin);
};
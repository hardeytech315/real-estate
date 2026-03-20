import Property from "../models/Property.js";

export const createProperty = async (req, res) => {
  const property = await Property.create({
    ...req.body,
    listedBy: req.user._id
  });

  res.status(201).json(property);
};

export const getProperties = async (req, res) => {
  const properties = await Property.find().populate("listedBy", "name email");
  res.json(properties);
};
import Property from "../models/Property.js";
import Transaction from "../models/Transaction.js";

export const buyProperty = async (req, res) => {
  const property = await Property.findById(req.params.id);

  if (!property || property.status === "sold") {
    return res.status(400).json({ message: "Property not available" });
  }

  property.status = "sold";
  await property.save();

  const transaction = await Transaction.create({
    property: property._id,
    buyer: req.user._id,
    amount: property.price
  });

  res.status(201).json(transaction);
};
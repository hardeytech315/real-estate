import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    price: Number,
    location: String,
    status: {
      type: String,
      enum: ["available", "sold"],
      default: "available"
    },
    listedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Property", propertySchema);
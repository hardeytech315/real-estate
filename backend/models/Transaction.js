import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property"
    },
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    amount: Number
  },
  { timestamps: true }
);

export default mongoose.model("Transaction", transactionSchema);
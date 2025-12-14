import mongoose from "mongoose";

const glassSchema = mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String, required: true }, // PNG or image URL
  price: { type: Number, required: true },
  description: { type: String }
}, { timestamps: true });

const Glass = mongoose.model("Glass", glassSchema);

export default Glass; // ✅ Use correct variable name

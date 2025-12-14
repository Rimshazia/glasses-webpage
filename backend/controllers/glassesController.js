import Glass from "../models/glass.js";

// Get all glasses
export const getGlasses = async (req, res) => {
  try {
    const glasses = await Glass.find();
    res.json(glasses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add new glass
export const addGlass = async (req, res) => {
  const { name, image, price, description } = req.body;
  try {
    const glass = new Glass({ name, image, price, description });
    const savedGlass = await glass.save();
    res.status(201).json(savedGlass);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
export default {getGlasses, addGlass}

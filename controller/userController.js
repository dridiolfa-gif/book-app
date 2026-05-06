import User from "./models/User.js";

export const createUser = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      res.status(400).json({ success: false, message: "name required !" });
    }
    const newUser = await User.create({ name });
    res.status(201).json({});
  } catch (error) {
    res.status(500).json({ succes: false, message: "something went wrong!" });
  }
};

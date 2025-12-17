const Paste = require("../models/Paste");

// GET all pastes
exports.getPastes = async (req, res) => {
  try {
    const pastes = await Paste.find().sort({ createdAt: -1 });
    res.json(pastes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single paste
exports.getPasteById = async (req, res) => {
  try {
    const paste = await Paste.findById(req.params.id);
    if (!paste) {
      return res.status(404).json({ message: "Paste not found" });
    }
    res.json(paste);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE paste
exports.createPaste = async (req, res) => {
  try {
    const { title, content } = req.body;

    const paste = await Paste.create({ title, content });
    res.status(201).json(paste);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE paste
exports.updatePaste = async (req, res) => {
  try {
    const paste = await Paste.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!paste) {
      return res.status(404).json({ message: "Paste not found" });
    }

    res.json(paste);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE paste
exports.deletePaste = async (req, res) => {
  try {
    const paste = await Paste.findByIdAndDelete(req.params.id);

    if (!paste) {
      return res.status(404).json({ message: "Paste not found" });
    }

    res.json({ message: "Paste deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

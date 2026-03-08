const Notes = require("../models/notes");

const handleUserNotesPostRoute = async (req, res) => {
  try {
    const { title, description, mood } = req.body;

    if (!title || !description || !mood) {
      return res.status(400).json({ msg: "all the fields are required" });
    }

    const newNote = await Notes.create({
      title,
      description,
      mood,
      userId: req.user.userId,
    });

    return res.status(201).json({ msg: "notes created successFully", newNote });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "server error" });
  }
};

const handleUserGetNotesRoute = async (req, res) => {
  try {
    const { userId } = req.user;

    const allNotes = await Notes.find({ userId });
    // .find returns always an array so an empty array is a truthy value
    if (allNotes.length === 0) {
      return res.status(404).json({ msg: "No notes found" });
    }

    return res.status(200).json(allNotes);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "server error" });
  }
};

const handleUserEditNotesRoute = async (req, res) => {
  try {
    const id = req.params.id;
    const { userId } = req.user;
    const body = req.body;

    const updatedNote = await Notes.findByIdAndUpdate(
      { _id: id, userId: userId },
      body,
      { new: true,
        runValidators: true
       }
      
    );
    if (!updatedNote) {
      return res.status(404).json({ msg: "notes not found or unauthorized" });
    }
    return res.status(200).json({ msg: "updated", updatedNote });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "server error" });
  }
};

const handleUserDeleteNotesRoute = async (req, res) => {
  try {
    const id = req.params.id;
    const { userId } = req.user;

    const deletedNote = await Notes.findOneAndDelete({
      _id: id,
      userId: userId,
    });

    if (!deletedNote) {
      return res.status(404).json({ msg: "Note not found or unauthorized" });
    }

    return res.status(200).json({
      msg: "Note deleted successfully",
      deletedNote,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "server error" });
  }
};

module.exports = {
  handleUserNotesPostRoute,
  handleUserGetNotesRoute,
  handleUserEditNotesRoute,
  handleUserDeleteNotesRoute,
};

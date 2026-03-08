
const mongoose = require("mongoose");

const notesSchema = new mongoose.Schema({
    title:{
        type : String,
        required : true
    },
    description:{
        type : String,
        required: true
    },
    mood : {
        type: String,
        enum: ["happy", "sad", "angry", "stress", "excited", "calm", "tired"],
        required: true,
    },
    userId: {
        type : mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
}, {timestamps: true})

const Notes = mongoose.model('Notes', notesSchema);

module.exports = Notes;
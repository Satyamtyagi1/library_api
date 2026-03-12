const mongoose = require("mongoose");

const librarySchema = new mongoose.Schema({
  Title: {
    type: String,
    required: true
  },
  Author: {
    type: String,
    required: true,
    unique: true
  },
  ISBN: {
    type: Number,
    required: true,
    unique: true
  },
  Category: {
    type: String,
    required: true
  },
  Publisher: {
    type: String,
    required: true
  },
  PublicationYear: {
    type: String,
    required: true
  },
  Totalcopies: {
    type: Number,
    min: 1,
    required: true
  },
  Availablecopies: {
    type: Number,
    min: 0,
    required: true
  },
  ShelfLocation: {
    type: String,
    required: true
  },
  Booktype: {
    type: String,
    default: "Reference"
  },
  status: {
    type: String,
    default: "Available"
  }
});

module.exports = mongoose.model("Library", librarySchema);
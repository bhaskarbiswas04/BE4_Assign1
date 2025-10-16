const mongoose = require("mongoose");

const booksSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  publishedYear: {
    type: Number,
    required: true,
  },
  genre: [
    {
      type: String,
    },
  ],
  language: {
    type: String,
  },
  country: {
    type: String,
  },
  rating: {
    type: Number,
    required: true,
  },
  summary: {
    type: String,
  },
  coverImageUrl: {
    type: String,
  },
});

const Books = mongoose.model("Books", booksSchema);
module.exports = {Books};
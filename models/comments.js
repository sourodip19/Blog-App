const mongoose = require("mongoose");
const { User } = require("./user");
const  Blog  = require("./blog");

const commentschema = new mongoose.Schema({
  comment: {
    type: String,
    required: true,
  },
  blogId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "blog",
  },
  createdby: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },
});


const Comment = mongoose.model("comment",commentschema);
module.exports = Comment;
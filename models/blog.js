const mongoose = require('mongoose');
const { User } = require('./user');

const blogschema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  body: {
    type: String,
    required: true,
  },
  coverImageUrl: {
    type: String,
  },
  createdby: {
    type:  mongoose.Schema.Types.ObjectId,
    ref: 'user',
  },
},
{timestamps:true},
);


const Blog = mongoose.model("blog",blogschema);
module.exports = Blog;
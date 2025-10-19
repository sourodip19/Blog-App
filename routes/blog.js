const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Blog = require('../models/blog');
const Comment = require('../models/comments');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/images/`));
  },
  filename: function (req, file, cb) {
    const filename = `${Date.now()}-${file.originalname}`;
    cb(null, filename);
  },
});
const upload = multer({ storage: storage });

router.get("/add-new", (req, res) => {
  return res.render("addblog", {
    user: req.user,
  });
});

router.post("/", upload.single("coverImageUrl"), async(req, res) => {
  const {title,body} = req.body;
  const blog = await Blog.create(
    {
      title,
      body,
      coverImageUrl: `/images/${req.file.filename}`,
      createdby: req.user._id,
    }
  )
  return res.redirect(`/blog/${blog._id}`);
  
});

router.get('/:id',async(req,res)=>
{
  const blog = await Blog.findById(req.params.id).populate("createdby");
  const comment = await Comment.find({blogId:req.params.id}).populate('createdby');
  return res.render('blog',
  {
    user:req.user,
    blog,
    comment,
  })
})

router.post('/comment/:blogId',async(req,res)=>
{
  const comment = await Comment.create({
    comment:req.body.comment,
    blogId:req.params.blogId,
    createdby:req.user._id,
  })
  return res.redirect(`/blog/${req.params.blogId}`);
})
module.exports = router;

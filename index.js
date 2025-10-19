require('dotenv').config();

const path = require("path");
const express = require("express");
const app = express();
const PORT = process.env.PORT || 8000;
const UserRouter = require("./routes/user");
const BlogRouter = require("./routes/blog");
const mongoose = require("mongoose");
const cookieparser = require('cookie-parser');
const { checkforAuthCookie } = require("./middlewares/authentication");
const Blog = require('./models/blog');

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("Database connected successfully"))
  .catch((err) =>
    console.log("Error occcured while connecting to database ", err)
  );


app.use(express.static(path.resolve("./public")));

app.use(cookieparser());
app.use(checkforAuthCookie('token'));
app.use(express.urlencoded({extended:false}));
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.get('/',async(req,res)=>
{
  const allBlogs = await Blog.find({});
  res.render('home',{
    user:req.user,
    blogs: allBlogs,
  });
})
app.use("/user", UserRouter);
app.use("/blog",BlogRouter);
app.listen(PORT, () => console.log("Server is running at port ", PORT));

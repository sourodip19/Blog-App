const express = require("express");
const { User } = require("../models/user");

const router = express.Router();

router.get("/signup", (req, res) => {
  return res.render("signup");
});

router.post("/signup", async (req, res) => {
  const { fullname, email, password } = req.body;

  await User.create({
    fullname,
    email,
    password,
  });
  return res.redirect("/");
});

router.get("/signin", (req, res) => {
  return res.render("signin");
});

router.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  try {
    const token = await User.matchpasswordandGeneratetoken(email, password);
    console.log("token", token);
    res.cookie("token",token);
    return res.redirect("/");
  } catch (err) {
    return res.render('signin',{
        error:'Incorrect email or password',
    })
  }
});

router.get('/logout',(req,res)=>
{
    res.clearCookie('token').redirect('/user/signin');
})
module.exports = router;

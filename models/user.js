const mongoose = require("mongoose");
const { createHmac, randomBytes, hash } = require("crypto");
const { error } = require("console");
const {createTokenForUser} = require('../services/authentication')
const userschema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    salt: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    profilephoto: {
      type: String,
      default: "/public/images/unnamed.png",
    },
    role: {
      type: String,
      enum: ["ADMIN", "USER"],
      default: "USER",
    },
  },
  { timestamps: true }
);

userschema.pre("save", function (next) {
  const user = this;

  if (!user.isModified("password")) return next();

  const salt = randomBytes(16).toString();

  const hashedpassword = createHmac("sha256", salt)
    .update(user.password)
    .digest("hex");

  this.salt = salt;
  this.password = hashedpassword;
  next();
});

userschema.static(
  "matchpasswordandGeneratetoken",
  async function (email, password) {
    const user = await this.findOne({ email });
    if (!user) throw new Error("User not found !");
    const salt = user.salt;
    const hashedpassword = user.password;

    const userprovidedpassword = createHmac("sha256", salt)
      .update(password)
      .digest("hex");

    if (hashedpassword !== userprovidedpassword)
      throw new Error("Incorrect password !");

    const token = createTokenForUser(user);
    return token;
  }
);

const User = mongoose.model("user", userschema);
module.exports = { User };

const JWT = require('jsonwebtoken');

const secret = 'i am don mujhe rokega kaun ?';

function createTokenForUser(user)
{
    const payload = {
      _id: user.id,
      fullname: user.fullname,
      email: user.email,
      password: user._password,
      profilephoto: user.profilephoto,
      role: user.role,
    };

    const token = JWT.sign(payload,secret);
    return token;
}

function validateToken(token)
{
    const payload = JWT.verify(token,secret);
    return payload;
}


module.exports = 
{
    createTokenForUser,
    validateToken,
}

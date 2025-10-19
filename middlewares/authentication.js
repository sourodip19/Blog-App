const { validateToken } = require("../services/authentication");

function checkforAuthCookie(cookiename) {
  return (req, res, next) => {
    const tokencookievalue = req.cookies[cookiename];
    if (!tokencookievalue) return next();

     if (tokencookievalue) {
       try {
         const userpayload = validateToken(tokencookievalue);
         req.user = userpayload;
         res.locals.user = userpayload;
       } catch (err) {
         req.user = null;
         res.locals.user = null;
       }
     } else {
       req.user = null;
       res.locals.user = null; // <--- this line is the key change
     }
    console.log("res.locals.user:", res.locals.user);
    return next();
  };
}

module.exports = { checkforAuthCookie };

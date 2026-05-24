const ex = require("express");
const router = ex.Router();

const login = require("../models/login.js");
const passport = require("passport");
const wrapAsysc = require("../utils/wrapAsysc");
const {saveRedirectUrl}=require("../middleware.js")

// signup page
router.get("/signup", (req, res) => {
    res.render("signup/signup.ejs");
});

// signup route
router.post("/signup", wrapAsysc(async (req, res, next) => {
try {
let { username, email, password } = req.body;
    const newUser = new login({ email,username });
      // register user
        const registerUser = await login.register(newUser, password);
       // auto login after signup
        req.login(registerUser, (err) => {
             if (err) {
                return next(err);
            }
         req.flash("success", "signup successfully");
         res.redirect("/listen");
        });

    }
  catch (e) {
      req.flash("error", e.message);
     res.redirect("/signup");
    }
}));


// login page
router.get("/login", (req, res) => {
    res.render("signup/login.ejs");
});

// login route
router.post("/login",
saveRedirectUrl,
passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true
    }),
 wrapAsysc(async (req, res) => {
    console.log("LOGIN USER =", req.user);
     req.flash("success", "login successfully");
     let redirectUrl=res.locals.redirectUrl||"/listen"
     res.redirect(redirectUrl);
    })
);
//logout
// logout
router.get("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }req.flash("success", "you are logout");
        res.redirect("/listen");
     });});
     
module.exports = router;
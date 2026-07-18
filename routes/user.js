const express = require("express")
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl, isLoggedIn } = require("../middleware.js");
const userController  = require("../controllers/user.js");

router.route("/signup" )
    .get(userController.renderSignupRouteUser)
    .post(wrapAsync(userController.signupRouteUser ))

router.route("/login")
    .get(userController.renderLoginRouteUser )
    .post(saveRedirectUrl,  passport.authenticate("local",{failureRedirect : "/login" ,failureFlash:true,}), userController.loginRouteUser)

router.get("/logout" ,userController.logoutRouteUser )

router.get("/my-requests", isLoggedIn, wrapAsync(userController.myRequests));

module.exports = router;
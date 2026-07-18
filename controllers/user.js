const User = require("../models/user.js");
const Place = require("../models/place.js");

module.exports.renderSignupRouteUser =  (req,res) =>{
    res.render("./users/signup.ejs")
}

module.exports.signupRouteUser = async(req,res) =>{
    try {
        let {username,email,password} = req.body;
        const newUser = new User({email,username,role: "user"});
        const registerdUser = await User.register(newUser,password);
        console.log(registerdUser);
        req.login(registerdUser,(err) => {
        if (err) {
           return next(err); 
        }
        req.flash("success" , "Welcome to the AITG");
        res.redirect("/")
    })
        
    } catch (error) {
        req.flash("error", error.message);
        res.redirect("/signup")
    }
}

module.exports.renderLoginRouteUser = (req,res) =>{
    res.render("./users/login.ejs")
}

module.exports.loginRouteUser = async (req,res)=>{
    let { role } = req.body;
    
    // Check if the user selected Admin but is not the authorized admin account
    if (role === "admin" && (req.user.username !== "yash" || req.user.role !== "admin")) {
        req.logout((err) => {
            if (err) return next(err);
            req.flash("error", "You do not have admin privileges!");
            return res.redirect("/login");
        });
        return;
    }

    req.flash("success" , "Welcome back to the AITG");
    let redirectUrl = res.locals.redirectUrl || "/";
    res.redirect(redirectUrl)
}

module.exports.logoutRouteUser = (req,res,next) =>{
    req.logout((err) => {
        if (err) {          
           return next(err); 
        }
    })
    req.flash("success" ," you are logged out!")
    res.redirect("/");
}

module.exports.myRequests = async (req, res) => {
    const items = await Place.find({ author: req.user._id }).sort({ createdAt: -1 });
    res.render("users/my_requests.ejs", { items, page: "my-requests" });
};
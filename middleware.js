const Place = require("./models/place.js");
const expressError = require("./utils/expressError.js");
const {placeSchema }  = require("./schema.js");
const {reviewSchema}  = require("./schema.js");
const {packageSchema }  = require("./schema.js");
const Review = require("./models/review.js");

module.exports.isLoggedIn = (req,res,next)=>{
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error" , "you must be logged in to create place!")
        return res.redirect("/login");
    }
    next();
}

module.exports.saveRedirectUrl = (req,res,next)=>{
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;   
    }
    next();
}

module.exports.isAdmin = (req,res,next)=>{
    if (res.locals.currUser.role !== 'admin') {
        req.flash("error" ,"Only admins have permission to do this!")
        return res.redirect("/");
    }
    next();
}

module.exports.validatePlace = (req,res,next) =>{
        let {error} = placeSchema.validate(req.body);
        if(error){
            let errMsg = error.details.map((el) => el.message).join(",");
             throw new expressError(400,errMsg);
        }else{
            next();
        }
}

module.exports.validateReview = (req,res,next) =>{
        let {error} = reviewSchema.validate(req.body);
        if(error){
            let errMsg = error.details.map((el) => el.message).join(",");
             throw new expressError(400,errMsg);
        }else{
            next();
        }
}

module.exports.validatePackage = (req,res,next) =>{
        let {error} = packageSchema.validate(req.body);
        if(error){
            let errMsg = error.details.map((el) => el.message).join(",");
             throw new expressError(400,errMsg);
        }else{
            next();
        }
}

module.exports.isReviewAuthor = async(req,res,next)=>{
    let { id ,reviewId} = req.params;
    let review = await Review.findById(reviewId);
    if (!review.author || !review.author.equals(res.locals.currUser._id)) {
        req.flash("error" ,"You do not have permission to do this!")
        return res.redirect(`/places/${id}`);
    }
    next();
}
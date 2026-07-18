const express = require("express")
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const expressError = require("../utils/expressError.js");
const {reviewSchema}  = require("../schema.js");
const Review = require("../models/review.js");
const Place = require("../models/place.js");
const {validateReview, isLoggedIn,isReviewAuthor} = require("../middleware.js")
const reviewController  = require("../controllers/review.js");


//reviews
router.post("/",validateReview,isLoggedIn, wrapAsync(reviewController.createRouteReview ));

// review delete route
router.delete("/:reviewId" ,isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destroyRouteReview ));

module.exports = router;
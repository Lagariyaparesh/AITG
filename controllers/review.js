const Review = require("../models/review.js");
const Place = require("../models/place.js");

module.exports.createRouteReview = async (req, res) => {
  const place = await Place.findById(req.params.id);

  if (!place) {
    return res.status(404).send("Place not found");
  }

  const newReview = new Review(req.body.review);
  newReview.author = req.user._id;
  place.reviews.push(newReview._id);
  console.log(newReview);
  
  await newReview.save();
  await place.save();
  req.flash("success" ,"New review added!")
  res.redirect(`/places/${place._id}`);
}

module.exports.destroyRouteReview = async (req, res) => {
    let { id , reviewId } = req.params;
    await Place.findByIdAndUpdate(id,{$pull :{reviews :reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success" ," review deleted!")
    res.redirect(`/places/${id}`);
}
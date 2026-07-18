const Hotel = require("../models/hotel.js");
const Place = require("../models/place.js");

module.exports.renderNewForm = async (req, res) => {
    let { id } = req.params;
    const place = await Place.findById(id);
    if (!place) {
        req.flash("error", "Place not found!");
        return res.redirect("/places");
    }
    res.render("hotels/new.ejs", { place });
};

module.exports.createHotel = async (req, res) => {
    let { id } = req.params;
    const place = await Place.findById(id);
    if (!place) {
        req.flash("error", "Place not found!");
        return res.redirect("/places");
    }

    const newHotel = new Hotel(req.body.hotel);
    await newHotel.save();

    place.hotels.push(newHotel._id);
    await place.save();

    req.flash("success", "Hotel added successully!");
    res.redirect(`/places/${place._id}`);
};

module.exports.renderEditForm = async (req, res) => {
    let { id, hotelId } = req.params;
    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
        req.flash("error", "Hotel not found!");
        return res.redirect(`/places/${id}`);
    }
    res.render("hotels/edit.ejs", { id, hotel });
};

module.exports.updateHotel = async (req, res) => {
    let { id, hotelId } = req.params;
    await Hotel.findByIdAndUpdate(hotelId, { ...req.body.hotel });
    req.flash("success", "Hotel updated successfully!");
    res.redirect(`/places/${id}`);
};

module.exports.destroyHotel = async (req, res) => {
    let { id, hotelId } = req.params;
    await Place.findByIdAndUpdate(id, { $pull: { hotels: hotelId } });
    await Hotel.findByIdAndDelete(hotelId);
    req.flash("success", "Hotel deleted!");
    res.redirect(`/places/${id}`);
};

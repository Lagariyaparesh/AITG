const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const hotelController = require("../controllers/hotel.js");
const { isLoggedIn, isAdmin } = require("../middleware.js");

// New Hotel Form
router.get("/new", isLoggedIn, isAdmin, wrapAsync(hotelController.renderNewForm));

// Create Hotel
router.post("/", isLoggedIn, isAdmin, wrapAsync(hotelController.createHotel));

// Edit Hotel Form
router.get("/:hotelId/edit", isLoggedIn, isAdmin, wrapAsync(hotelController.renderEditForm));

// Update Hotel
router.put("/:hotelId", isLoggedIn, isAdmin, wrapAsync(hotelController.updateHotel));

// Delete Hotel
router.delete("/:hotelId", isLoggedIn, isAdmin, wrapAsync(hotelController.destroyHotel));

module.exports = router;
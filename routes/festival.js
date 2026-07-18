const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isAdmin } = require("../middleware.js");
const festivalController = require("../controllers/festival.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router.route("/")
    .post(isLoggedIn, isAdmin, upload.single("festival[image]"), wrapAsync(festivalController.createFestival));

router.get("/new", isLoggedIn, isAdmin, festivalController.renderNewForm);

router.route("/:id")
    .put(isLoggedIn, isAdmin, upload.single("festival[image]"), wrapAsync(festivalController.updateFestival))
    .delete(isLoggedIn, isAdmin, wrapAsync(festivalController.destroyFestival));

router.get("/:id/edit", isLoggedIn, isAdmin, wrapAsync(festivalController.renderEditForm));

module.exports = router;

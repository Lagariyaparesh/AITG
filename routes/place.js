const express = require("express")
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const expressError = require("../utils/expressError.js");
const Place = require("../models/place.js");
const { placeSchema } = require("../schema.js");
const { isLoggedIn, isAdmin, validatePlace } = require("../middleware.js");
const placeController = require("../controllers/place.js");
const multer = require('multer')
const { storage } = require("../cloudConfig.js")
const upload = multer({ storage })



router.route("/")
    .get(wrapAsync(placeController.index))
    // create route
    .post(isLoggedIn, upload.single("place[image]"), validatePlace, wrapAsync(placeController.createRouteListing))


router.get("/new", isLoggedIn, wrapAsync(placeController.newRouteListing))

router.route("/:id")
    //read route
    .get(wrapAsync(placeController.readRouteListing))
    //update route
    .put(upload.single("place[image]"), validatePlace, isLoggedIn, isAdmin, wrapAsync(placeController.updateRouteListing))
    //delete route
    .delete(isLoggedIn, isAdmin, wrapAsync(placeController.destroyRouteListing));

//edit route
router.get("/:id/edit", isLoggedIn, isAdmin, wrapAsync(placeController.editRouteListing));




module.exports = router;
const express = require("express");
const router = express.Router();
const packageController = require("../controllers/packages");
const wrapAsync = require("../utils/wrapAsync");
const { isLoggedIn, isAdmin, validatePackage } = require("../middleware");

router.get("/", wrapAsync(packageController.index));
router.get("/new", isLoggedIn, isAdmin, wrapAsync(packageController.renderNewForm));
router.post("/", isLoggedIn, isAdmin, validatePackage, wrapAsync(packageController.create));
router.post("/:id/toggle-status", isLoggedIn, isAdmin, wrapAsync(packageController.toggleStatus));
router.get("/:id", wrapAsync(packageController.show));
router.get("/:id/edit", isLoggedIn, isAdmin, wrapAsync(packageController.renderEditForm));
router.put("/:id", isLoggedIn, isAdmin, validatePackage, wrapAsync(packageController.update));
router.delete("/:id", isLoggedIn, isAdmin, wrapAsync(packageController.destroy));
router.post("/:id/book", wrapAsync(packageController.bookPackage));

module.exports = router;

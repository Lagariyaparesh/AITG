const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const { isLoggedIn, isAdmin } = require("../middleware");
const adminController = require("../controllers/admin");

// Apply middleware to all routes in this router
router.use(isLoggedIn);
router.use(isAdmin);

router.get("/", wrapAsync(adminController.index));

router.get("/places", wrapAsync(adminController.managePlaces));

router.get("/blogs", wrapAsync(adminController.manageBlogs));

router.get("/packages", wrapAsync(adminController.managePackages));

router.get("/users", wrapAsync(adminController.manageUsers));

router.get("/requests", wrapAsync(adminController.manageRequests));

router.post("/approve/:id", wrapAsync(adminController.approvePlace));

router.post("/reject/:id", wrapAsync(adminController.rejectPlace));

router.post("/requests/:id/status", wrapAsync(adminController.updateRequestStatus));

module.exports = router;

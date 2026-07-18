const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blogs");
const wrapAsync = require("../utils/wrapAsync");
const { isLoggedIn } = require("../middleware");
const multer = require('multer');
const { storage } = require("../cloudConfig");
const upload = multer({ storage });

router.route("/")
    .get(wrapAsync(blogController.index))
    .post(isLoggedIn, upload.array("blog[images]", 6), wrapAsync(blogController.createBlog));

router.get("/new", isLoggedIn, blogController.renderNewForm);
router.get("/my-blogs", isLoggedIn, wrapAsync(blogController.myBlogs));

router.route("/:id")
    .get(wrapAsync(blogController.showBlog))
    .delete(isLoggedIn, wrapAsync(blogController.deleteBlog));

router.post("/:id/like", isLoggedIn, wrapAsync(blogController.toggleLike));
router.post("/:id/comments", isLoggedIn, wrapAsync(blogController.postComment));

module.exports = router;

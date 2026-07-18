const Blog = require("../models/blog");

module.exports.index = async (req, res) => {
    const { q, category, location } = req.query;
    let filter = {};
    
    if (q) {
        filter.$or = [
            { title: { $regex: q, $options: 'i' } },
            { description: { $regex: q, $options: 'i' } }
        ];
    }
    
    if (category) filter.category = category;
    if (location) filter.location = { $regex: location, $options: 'i' };

    const allBlogs = await Blog.find(filter).populate("author").sort({ createdAt: -1 });
    res.render("blogs/index.ejs", { allBlogs, searchField: q, category, location });
};

module.exports.renderNewForm = (req, res) => {
    res.render("blogs/new.ejs");
};

module.exports.createBlog = async (req, res) => {
    const { title, description, location, category, tags, videoUrl } = req.body.blog;
    const newBlog = new Blog({
        title,
        description,
        location,
        category,
        tags: tags ? tags.split(",").map(tag => tag.trim()) : [],
        author: req.user._id,
        video: { url: videoUrl }
    });
    
    if (req.files) {
        newBlog.images = req.files.map(f => ({ url: f.path, filename: f.filename }));
    }
    
    await newBlog.save();
    req.flash("success", "Blog published successfully!");
    res.redirect("/blogs");
};

module.exports.showBlog = async (req, res) => {
    const { id } = req.params;
    const blog = await Blog.findById(id).populate("author").populate("comments.author");
    if (!blog) {
        req.flash("error", "Blog not found!");
        return res.redirect("/blogs");
    }
    res.render("blogs/show.ejs", { blog });
};

module.exports.deleteBlog = async (req, res) => {
    const { id } = req.params;
    await Blog.findByIdAndDelete(id);
    req.flash("success", "Blog deleted!");
    res.redirect("/blogs");
};

module.exports.myBlogs = async (req, res) => {
    const myBlogs = await Blog.find({ author: req.user._id }).populate("author").sort({ createdAt: -1 });
    res.render("blogs/index.ejs", { 
        allBlogs: myBlogs, 
        title: "My Stories",
        searchField: "",
        category: "",
        location: ""
    });
};

module.exports.toggleLike = async (req, res) => {
    const { id } = req.params;
    const blog = await Blog.findById(id);
    const userId = req.user._id;
    
    const index = blog.likes.indexOf(userId);
    if (index === -1) {
        blog.likes.push(userId);
    } else {
        blog.likes.splice(index, 1);
    }
    
    await blog.save();
    res.json({ success: true, likesCount: blog.likes.length, isLiked: index === -1 });
};

module.exports.postComment = async (req, res) => {
    const { id } = req.params;
    const { text } = req.body;
    const blog = await Blog.findById(id);
    
    blog.comments.push({
        text,
        author: req.user._id
    });
    
    await blog.save();
    req.flash("success", "Comment added!");
    res.redirect(`/blogs/${id}`);
};

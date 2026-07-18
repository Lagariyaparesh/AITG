const Place = require("../models/place");
const Blog = require("../models/blog");
const Package = require("../models/package");
const User = require("../models/user");

async function updatePlaceStatus(id, status, reason = "") {
    return Place.findByIdAndUpdate(
        id,
        {
            status,
            rejectionReason: status === "Rejected" ? reason : ""
        },
        { runValidators: true, new: true }
    );
}

module.exports.index = async (req, res) => {
    const counts = {
        places: await Place.countDocuments(),
        blogs: await Blog.countDocuments(),
        packages: await Package.countDocuments(),
        users: await User.countDocuments()
    };
    
    // Get some recent activity for the dashboard (optional)
    const recentPlaces = await Place.find().sort({ _id: -1 }).limit(5);
    
    res.render("admin/dashboard.ejs", { counts, recentPlaces, page: "dashboard" });
};

module.exports.managePlaces = async (req, res) => {
    const items = await Place.find({}).populate("author");
    res.render("admin/manage.ejs", { items, type: "places", page: "places" });
};

module.exports.manageBlogs = async (req, res) => {
    const items = await Blog.find().populate("author");
    res.render("admin/manage.ejs", { items, type: "blogs", page: "blogs" });
};

module.exports.managePackages = async (req, res) => {
    const items = await Package.find();
    res.render("admin/manage.ejs", { items, type: "packages", page: "packages" });
};

module.exports.manageUsers = async (req, res) => {
    const items = await User.find();
    res.render("admin/manage.ejs", { items, type: "users", page: "users" });
};

module.exports.manageRequests = async (req, res) => {
    const { q, status } = req.query;
    let filter = {};
    
    if (status) filter.status = status;
    
    let items;
    if (q) {
        // Search by title or user name
        items = await Place.find(filter)
            .populate("author")
            .then(places => places.filter(p => 
                p.title.toLowerCase().includes(q.toLowerCase()) || 
                (p.author && p.author.username.toLowerCase().includes(q.toLowerCase()))
            ));
    } else {
        items = await Place.find(filter).populate("author").sort({ createdAt: -1 });
    }
    
    res.render("admin/requests.ejs", { items, page: "requests", searchField: q, statusFilter: status });
};

module.exports.approvePlace = async (req, res) => {
    const { id } = req.params;

    try {
        const updatedPlace = await updatePlaceStatus(id, "Approved");

        if (!updatedPlace) {
            return res.status(404).json({ success: false, message: "Place not found." });
        }

        return res.json({
            success: true,
            message: "Place approved successfully.",
            place: {
                id: updatedPlace._id,
                status: updatedPlace.status
            }
        });
    } catch (err) {
        console.error("ERROR APPROVING PLACE:", err);
        return res.status(500).json({
            success: false,
            message: "Failed to approve place.",
            error: err.message
        });
    }
};

module.exports.rejectPlace = async (req, res) => {
    const { id } = req.params;
    const reason = req.body.reason || "";

    try {
        const updatedPlace = await updatePlaceStatus(id, "Rejected", reason);

        if (!updatedPlace) {
            return res.status(404).json({ success: false, message: "Place not found." });
        }

        return res.json({
            success: true,
            message: "Place rejected successfully.",
            place: {
                id: updatedPlace._id,
                status: updatedPlace.status,
                rejectionReason: updatedPlace.rejectionReason
            }
        });
    } catch (err) {
        console.error("ERROR REJECTING PLACE:", err);
        return res.status(500).json({
            success: false,
            message: "Failed to reject place.",
            error: err.message
        });
    }
};

module.exports.updateRequestStatus = async (req, res) => {
    const { id } = req.params;
    const { status, reason } = req.body;
    
    console.log("APPROVE REQUEST ATTEMPTED:");
    console.log("- ID:", id);
    console.log("- STATUS:", status);
    console.log("- REASON:", reason);

    try {
        const updatedPlace = await updatePlaceStatus(id, status, reason);
        
        if (!updatedPlace) {
            req.flash("error", "Place not found.");
            return res.redirect("/admin/requests");
        }

        req.flash("success", `Request ${status.toLowerCase()} successfully!`);
    } catch (err) {
        console.error("ERROR UPDATING REQUEST:", err);
        req.flash("error", "Failed to update request status: " + err.message);
    }
    
    res.redirect("/admin/requests");
};

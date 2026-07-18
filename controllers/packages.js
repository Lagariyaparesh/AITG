const Package = require("../models/package");
const Booking = require("../models/booking");

function normalizePackageData(packageData) {
    const places = (packageData.places || "")
        .split(",")
        .map((place) => place.trim())
        .filter(Boolean);

    const itinerary = Array.isArray(packageData.itinerary)
        ? packageData.itinerary
            .filter((item) => item && item.title && item.description)
            .map((item, index) => ({
                day: Number(item.day) || index + 1,
                title: item.title.trim(),
                description: item.description.trim()
            }))
        : [];

    const lat = packageData.coordinates && packageData.coordinates.lat !== "" ? Number(packageData.coordinates.lat) : undefined;
    const lng = packageData.coordinates && packageData.coordinates.lng !== "" ? Number(packageData.coordinates.lng) : undefined;

    const normalizedData = {
        title: packageData.title,
        description: packageData.description,
        duration: packageData.duration,
        price: Number(packageData.price),
        category: packageData.category,
        location: packageData.location,
        places,
        itinerary
    };

    if (lat !== undefined || lng !== undefined) {
        normalizedData.coordinates = { lat, lng };
    }

    if (packageData.imageUrl) {
        normalizedData.image = {
            url: packageData.imageUrl,
            filename: "package-image-url"
        };
    }

    return normalizedData;
}

module.exports.index = async (req, res) => {
    const { category, priceRange, duration } = req.query;
    let filter = { status: "Active" };
    
    if (category) filter.category = category;
    if (priceRange) filter.price = { $lte: parseInt(priceRange) };
    if (duration) filter.duration = { $regex: duration, $options: 'i' };

    const allPackages = await Package.find(filter);
    res.render("packages/index.ejs", { 
        allPackages, 
        category: category || "", 
        priceRange: priceRange || "", 
        duration: duration || "" 
    });
};

module.exports.show = async (req, res) => {
    const { id } = req.params;
    const package = await Package.findById(id);
    if (!package) {
        req.flash("error", "Tour Package not found!");
        return res.redirect("/packages");
    }
    if (package.status === "Inactive" && (!req.user || req.user.role !== "admin")) {
        req.flash("error", "This package is currently unavailable.");
        return res.redirect("/packages");
    }
    res.render("packages/show.ejs", { package });
};

module.exports.renderNewForm = async (req, res) => {
    res.render("packages/new.ejs");
};

module.exports.create = async (req, res) => {
    const packageData = normalizePackageData(req.body.package);
    const newPackage = new Package(packageData);
    await newPackage.save();
    req.flash("success", "Package created successfully.");
    res.redirect(`/packages/${newPackage._id}`);
};

module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;
    const package = await Package.findById(id);

    if (!package) {
        req.flash("error", "Tour Package not found!");
        return res.redirect("/admin/packages");
    }

    res.render("packages/edit.ejs", { package });
};

module.exports.update = async (req, res) => {
    const { id } = req.params;
    const packageData = normalizePackageData(req.body.package);

    const updatedPackage = await Package.findByIdAndUpdate(id, packageData, { new: true, runValidators: true });

    if (!updatedPackage) {
        req.flash("error", "Tour Package not found!");
        return res.redirect("/admin/packages");
    }

    req.flash("success", "Package updated successfully.");
    res.redirect(`/packages/${updatedPackage._id}`);
};

module.exports.destroy = async (req, res) => {
    const { id } = req.params;
    const deletedPackage = await Package.findByIdAndDelete(id);

    if (!deletedPackage) {
        req.flash("error", "Tour Package not found!");
        return res.redirect("/admin/packages");
    }

    req.flash("success", "Package deleted successfully.");
    res.redirect("/admin/packages");
};

module.exports.toggleStatus = async (req, res) => {
    const { id } = req.params;
    const package = await Package.findById(id);

    if (!package) {
        req.flash("error", "Tour Package not found!");
        return res.redirect("/admin/packages");
    }

    package.status = package.status === "Active" ? "Inactive" : "Active";
    await package.save();

    req.flash("success", `Package ${package.status.toLowerCase()} successfully.`);
    res.redirect("/admin/packages");
};

module.exports.bookPackage = async (req, res) => {
    const { id } = req.params;
    const selectedPackage = await Package.findById(id);

    if (!selectedPackage || selectedPackage.status === "Inactive") {
        req.flash("error", "This package is currently unavailable for booking.");
        return res.redirect("/packages");
    }

    const { name, email, bookingDate, numberOfPeople } = req.body.booking;
    
    const newBooking = new Booking({
        user: req.user ? req.user._id : null,
        package: id,
        name,
        email,
        bookingDate,
        numberOfPeople
    });
    
    await newBooking.save();
    req.flash("success", "Trip booked successfully! We will contact you soon with the details.");
    res.redirect(`/packages/${id}`);
};

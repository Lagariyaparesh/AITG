const Festival = require("../models/festival.js");

module.exports.renderNewForm = (req, res) => {
    res.render("festivals/new.ejs");
};

module.exports.createFestival = async (req, res, next) => {
    let url = req.file.path;
    let filename = req.file.filename;
    const newFestival = new Festival(req.body.festival);
    newFestival.image = { url, filename };
    await newFestival.save();
    req.flash("success", "New Festival Added!");
    res.redirect("/");
};

module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const festival = await Festival.findById(id);
    if (!festival) {
        req.flash("error", "Festival you requested for does not exist!");
        return res.redirect("/");
    }
    let originalImageUrl = festival.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
    res.render("festivals/edit.ejs", { festival, originalImageUrl });
};

module.exports.updateFestival = async (req, res) => {
    let { id } = req.params;
    let festival = await Festival.findByIdAndUpdate(id, { ...req.body.festival });

    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        festival.image = { url, filename };
        await festival.save();
    }

    req.flash("success", "Festival Updated!");
    res.redirect("/");
};

module.exports.destroyFestival = async (req, res) => {
    let { id } = req.params;
    let deletedFestival = await Festival.findByIdAndDelete(id);
    console.log(deletedFestival);
    req.flash("success", "Festival Deleted!");
    res.redirect("/");
};

const Place = require("../models/place.js");

module.exports.index = async (req,res)=>{
    const { q } = req.query;
    let allPlaces;
    
    const filter = { status: "Approved" };
    if (q) {
        filter.$or = [
            { title: { $regex: q, $options: 'i' } },
            { location: { $regex: q, $options: 'i' } }
        ];
    }
    allPlaces = await Place.find(filter);
    
    res.render("places/index.ejs" , {allPlaces, searchField: q});
}

module.exports.newRouteListing = async (req,res)=>{
     res.render("places/new.ejs");
}

module.exports.readRouteListing = async (req, res) => {
    let { id } = req.params;
    const place = await Place.findById(id)
        .populate({ path: "reviews", populate: { path: "author" } })
        .populate("hotels")
        .populate("author");
    if(!place){
        req.flash("error" ,"Place not found!")
        res.redirect("./places");
    }
    res.render("./places/show.ejs", { place });
}

module.exports.createRouteListing = async (req, res, next) => {
    let url = req.file.path;
    let filename = req.file.filename;

    const newPlace = new Place(req.body.place);
    newPlace.image = { url, filename };
    newPlace.author = req.user._id;
    
    // If admin creates, it's auto-approved
    if (req.user.role === 'admin') {
        newPlace.status = 'Approved';
    } else {
        newPlace.status = 'Pending';
    }

    await newPlace.save();
    if (newPlace.status === 'Approved') {
        req.flash("success", "New place created and published!");
    } else {
        req.flash("success", "Request submitted! It will appear after admin approval.");
    }
    res.redirect("/places");
}

module.exports.editRouteListing = async (req, res) => {
    let { id } = req.params;
    const place = await Place.findById(id);
    if(!place){
        req.flash("error" ,"Place not found!")
        res.redirect("./places");
    }

    let originalImageUrl = place.image.url;
    originalImageUrl = originalImageUrl.replace("/upload" , "/upload/h_200,w_250");
    res.render("./places/edit.ejs", { place ,originalImageUrl });
}

module.exports.updateRouteListing = async (req, res) => {

    let { id } = req.params;
    let placeData = req.body.place;
    

    if (!placeData.image || !placeData.image.url) {
      delete placeData.image;
    }

    let place =  await Place.findByIdAndUpdate(id, placeData);
    if (typeof req.file !== "undefined") {
            let url =req.file.path;
            let filename = req.file.filename;
            place.image = {url,filename};
            await place.save();
     }
    req.flash("success", "Place updated!");
    res.redirect(`/places/${id}`);
  }

module.exports.destroyRouteListing = async (req, res) => {
    let { id } = req.params;
    let deletePlace = await Place.findByIdAndDelete(id);
    console.log(deletePlace);
    req.flash("success" ,"place deleted!")
    res.redirect("/places");
}
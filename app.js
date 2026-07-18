const path = require("path");
const isProd = process.env.NODE_ENV === "production";

if (!isProd) {
    require("dotenv").config({ path: path.join(__dirname, ".env") });
}

const express = require("express");
const app = express();

if (isProd) {
    app.set("trust proxy", 1);
}
const mongoose = require("mongoose");
const { title } = require("process");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const expressError = require("./utils/expressError.js");
const { error } = require("console");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js")


const placeRouter = require("./routes/place.js")
const reviewRouter = require("./routes/review.js")
const userRouter = require("./routes/user.js")
const festivalRouter = require("./routes/festival.js")
const Festival = require("./models/festival.js")
const Blog = require("./models/blog.js");
const wrapAsync = require("./utils/wrapAsync.js");

const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/aitg";
const PORT = Number(process.env.PORT) || 8080;
const sessionSecret = process.env.SECRET;

if (isProd && !sessionSecret) {
    console.error("FATAL: SECRET environment variable is required in production.");
    process.exit(1);
}

const resolvedSessionSecret = sessionSecret || "dev-only-insecure-secret-not-for-production";

main()
    .then(() => {
        console.log("connected to db");
    })
    .catch((err) => {
        console.log(err);
    });

app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

const sessionOptions = {
    secret: resolvedSessionSecret,
    resave: false,
    saveUninitialized: true,
    name: "aitg.sid",
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: isProd,
        sameSite: "lax",
    },
};

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

async function main() {
    await mongoose.connect(MONGO_URL);
}

app.use((req,res,next) =>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

app.get("/", wrapAsync(async (req, res) => {
    const allFestivals = await Festival.find({});
    const latestBlogs = await Blog.find({}).populate("author").sort({ createdAt: -1 }).limit(3);
    res.render("places/home.ejs", { festivals: allFestivals, latestBlogs });
}));

app.use("/festivals", festivalRouter);

app.use("/places", placeRouter);
app.use("/places/:id/reviews", reviewRouter);
const hotelRouter = require("./routes/hotel");
app.use("/places/:id/hotels", hotelRouter);
const blogRouter = require("./routes/blog");
app.use("/blogs", blogRouter);
const packageRouter = require("./routes/packages");
app.use("/packages", packageRouter);
const adminRouter = require("./routes/admin");
app.use("/admin", adminRouter);
app.use("/", userRouter);

app.use((req, res, next) => {
    next(new expressError(404, "Page not found!"));
});
app.listen(PORT, () => {
    console.log("listening on port", PORT);
});

mongoose.connection.once("open", () => {
  console.log("CONNECTED DATABASE:", mongoose.connection.name);
});

const express = require("express");
const { url } = require("../models/url");
const { restrictTo } = require("../middlewares/auth");

const router = express.Router();

router.get("/admin/urls", restrictTo(['Admin']), async (req,res) => {
    const allUrls = await url.find({});
    return res.render("home", {
        allUrls: allUrls,
    });
});

router.get("/", restrictTo(['Normal']), async (req,res) => {
    const allUrls = await url.find({ createdBy: req.user._id });
    return res.render("home", {
        allUrls: allUrls,
    });
});

router.get("/signup", (req,res) => {
    return res.render("signup");
});

router.get("/login", (req,res) => {
    return res.render("login");
});

module.exports = router;
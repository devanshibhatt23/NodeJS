const { Router } = require("express");
const User = require("../models/user");

const router = Router();

router.get("/signin", (req,res) => {
    res.render("signin");
});

router.get("/signup", (req,res) => {
    res.render("signup");
});

router.post("/signup", async (req,res) => {
    const { fullName, email, password } = req.body;

    await User.create({
        fullName, 
        email,
        password,
    });

    res.redirect("/");
});

router.post("/signin", async (req,res) => {
    const { email, password } = req.body;

    const user = await User.verifyPassword(email,password);
    console.log(`Signed in ${user}`);

    res.redirect("/");
})

module.exports = router;
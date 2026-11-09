const { getUser } = require("../service/auth");

async function restrictToLoggedInUsers(req, res, next) {
    // const userUid = req.cookies?.token;
    const tokenInHeader = req.headers["authorization"];
    const userUid = tokenInHeader.split("Bearer ")[1];

    if(!userUid) {
        return res.redirect("/login");
    }

    try {
        const user = getUser(userUid);

        if(!user) {
            return res.redirect("/login");
        }

        req.user = user;
        next();
    } catch(error) {
        return res.redirect("/login");
    }
}

async function checkAuth(req, res, next) {
    console.log(req.headers);
    // const userUid = req.cookies?.token;
    const tokenInHeader = req.headers["authorization"];

    console.log(tokenInHeader);

    const userUid = tokenInHeader.split("Bearer ")[1];

    try {
        const user = getUser(userUid);
        req.user = user;
    } catch(error) {
        req.user = null;
    }

    next();
}

module.exports = {
    restrictToLoggedInUsers,
    checkAuth,
};
const { getUser } = require("../service/auth");

function checkForAuthentication(req,res,next) {
    const tokenCookie = req.cookies?.token;
    req.user = null;

    if(!tokenCookie) {
        return next();
    }

    const token = tokenCookie;
    const user = getUser(token);

    req.user = user;
    next();
}

function restrictTo(roles) {
    return function(req,res,next) {
        if(!req.user) {
            return res.redirect("./login");
        }

        if(!roles.includes(req.user.role)) {
            return res.end("unauthorised");
        }

        next();
    }
}

// async function restrictToLoggedInUsers(req, res, next) {
//     // const userUid = req.cookies?.token;
//     const tokenInHeader = req.headers["authorization"];
//     const userUid = tokenInHeader.split("Bearer ")[1];

//     if(!userUid) {
//         return res.redirect("/login");
//     }

//     try {
//         const user = getUser(userUid);

//         if(!user) {
//             return res.redirect("/login");
//         }

//         req.user = user;
//         next();
//     } catch(error) {
//         return res.redirect("/login");
//     }
// }

// async function checkAuth(req, res, next) {
//     console.log(req.headers);
//     // const userUid = req.cookies?.token;
//     const tokenInHeader = req.headers["authorization"];

//     console.log(tokenInHeader);

//     const userUid = tokenInHeader.split("Bearer ")[1];

//     try {
//         const user = getUser(userUid);
//         req.user = user;
//     } catch(error) {
//         req.user = null;
//     }

//     next();
// }

module.exports = {
    // restrictToLoggedInUsers,
    // checkAuth,

    checkForAuthentication,
    restrictTo,
};
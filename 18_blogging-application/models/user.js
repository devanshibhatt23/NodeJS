const { Schema, model } = require("mongoose");
const { createHash, randomBytes } = require("crypto");

const userSchema = new Schema({
    fullName: {
        type: String,
        require: true,
    },

    email: {
        type: String,
        require: true,
        unique: true,
    },

    salt: {
        type: String,
    },

    password: {
        type: String,
        require: true,
    },

    profileImageUrl: {
        type: String,
        default: "/public/images/image.png",
    },

    role: {
        type: String,
        enum: ["User", "Admin"],
        default: "User",
    },

}, { timestamps: true });

userSchema.pre("save", function () {
    const user = this;

    if(!user.isModified("password")) return;

    const salt = randomBytes(16).toString();

    const hashedPassword = createHash("sha256").update(salt+this.password).digest("hex");

    user.salt = salt;
    user.password = hashedPassword;
});

userSchema.statics.verifyPassword = async function (email,password) {
    const user = await this.findOne({ email });

    if(!user) {
        throw new Error("User not found");
    }

    const hashedPassword = createHash("sha256").update(user.salt + password).digest("hex");

    if(hashedPassword !== user.password) {
        throw new Error("Incorrect email or password"); 
    }

    return {...user, password: undefined, salt: undefined};
};

const User = model("user", userSchema);

module.exports = User;
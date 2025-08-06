import mongoose, { model, models } from "mongoose"

const userSchema = new mongoose.Schema({
    username: String,
    password: String,
    publicKey: String,
    privateKey: String,
})

export const userModel = models.User || model("User", userSchema)
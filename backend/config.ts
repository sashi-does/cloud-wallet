import mongoose from "mongoose";

const uri = 'mongodb://localhost:27017/'

async function connectDb() {
    await mongoose.connect(uri)
}

export default connectDb
import express from "express"
import {Keypair} from "@solana/web3.js"
import jwt from "jsonwebtoken"
import { userModel } from "./model/userModel"
import connectDb from "./config"

const JWT_SECRET = 'sashi'

const app = express()

await connectDb()
app.use(express.json())


app.get("/", () => {

})

app.post("/api/v1/signup", (req, res) => {
    const username = req.body.username
    const password = req.body.password
    const keypair = new Keypair()
    userModel.create({
        username,
        password,
        publicKey: keypair.publicKey,
        privateKey: keypair.secretKey,
    })
    res.json({
        publicKey: keypair.publicKey
    })
})

app.post("/api/v1/signin", (req, res) => {
    const username = req.body.username
    const password = req.body.password
    const user = userModel.findOne({
        username,
        password
    })
    if(user) {
        const token = jwt.sign({
            userId: (user as any)._id
        }, JWT_SECRET)
        res.json({
            publicKey: (user as any).publicKey
        })
    }
    else {
        res.json({
            message: "Errro"
        })
    }
})
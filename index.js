const express = require("express")
const app = express()
const path = require("path")
const hbs = require("hbs")
const tempelatepath = path.join(__dirname, '../tempelates')
const collection = require("./mongodb")

app.use(express.json())
app.set("viw engine", "hbs")
app.set("views", tempelatepath)
app.use(express.urlencoded({ extended: false }))

app.get("/", (req, res) => {
    res.render("login")
})
app.get("/signup", (req, res) => {
    res.render("signup")
})

app.post("/signup", async(req, res) => {
    const data = {
        name: req.body.name,
        password: req.body.password,
    }

    await collection.insertMany([data])
    res.render("home")

})
app.post("/login", async(req, res) => {
    try {
        const check = await collection.findOne({ name: req.body.name })
        if (check.password === req.body.password) {
            res.render("home")
        } else {
            res.send("Wrong password")
        }
    } catch {
        res.send("Wrong details")
    }


})

app.listen(3000, () => {
    console.log("port connected");
})
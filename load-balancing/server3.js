const express = require("express")
const app = express()

app.get("/users",(req,res) => res.json({name: "nazril",server: "3"}))
app.listen("3003",() => console.log("Server 3 Running"))

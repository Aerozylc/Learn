const express = require("express")
const app = express()

app.get("/users",(req,res) => res.json({name: "nazril",server: "4"}))
app.listen("3004",() => console.log("Server 4 Running"))

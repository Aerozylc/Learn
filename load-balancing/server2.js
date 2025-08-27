const express = require("express")
const app = express()

app.get("/products",(req,res) => res.json({item: "figure",server: "2"}))
app.listen("3002",() => console.log("Server 2 Running"))

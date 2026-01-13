require('dotenv').config()
const express = require("express");

const app = express();

const PORT = 3000;

app.get(("/") , (req,res) => {
    res.send("Hello world");
});

app.get(("/yutube"), (req, res) => {
     res.send("Welcome to Yutube");
})
app.get(("/about"), (req, res) => {
    res.send("<H1>Hello  Yaro...</H1>");
})
 
app.get(("/connect"), (req, res) => {
    res.send("<a href = \"https://www.vecteezy.com/photo/41166062-ai-generated-hawk-high-quality-image\">");
})

app.listen(process.env.PORT, () =>{
    console.log(`Server is running on port " + ${PORT}`);
})

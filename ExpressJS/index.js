// package. json ==> type = commonjs ==> const express = require ('express' )
// package. json ==> type = module ==> import express from 'express'

const express = require('express');
const path = require('path');

const app = express();

// create a route
app.get('/', function(req, res) {
    res.send("Hello Express JS 😎 !!");
});

app.get("/profile", function(req, res) {
    res.send("Profile 📃");
});

app.get("/login", function(req, res) {
    const __dirname = path.resolve();
    const filename = path.join(__dirname, "Pages", "login.html");
    res.sendFile(filename);
});

app.listen(2026, () => {
    console.log("✅ Server is running 🏃‍♂️");
});
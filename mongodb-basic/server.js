const express = require('express');
const app = express();
const userModel = require('./model/userModel');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ejs setup
app.set("view engine", "ejs");
// ejs --> views folder

app.get('/', (req, res) => {
    res.render("index");
});

// CRUD
// Create (post)
app.post('/create', async (req, res) => {
    let {fname, uname,email, img} = req.body;

    let createUser = await userModel.create({
        fullname: fname,
        username: uname,
        email: email,
        image: img
    });
    res.redirect("/card");
});

// Read
app.get('/card', async (req, res) => {
    let CardData = await userModel.find();

    res.render("card", {data: CardData});
});

// Update
app.get("/edit/:id", async (req, res) => {
    // show data into filed
    let singleUser = await userModel.findOne({_id: req.params.id});

    res.render("edit", {data: singleUser});
})

// update user data
app.post("/update/:id", async (req, res) => {
    let {fname, uname, email, img} = req.body;
    await userModel.findOneAndUpdate(
        {_id: req.params.id}, 
        {
            fullname: fname,
            username: uname,
            email: email,
            image: img,
        }, 
        {new: true});
        res.redirect("/card");
});

// Delete
app.get("/delete/:id", async (req, res) => {
    console.log(req.params.id);
    await userModel.findOneAndDelete({_id: req.params.id});

    res.redirect("/card");
});


app.listen("3000", () => {
    console.log('Server is running 🏃‍♂️');
});
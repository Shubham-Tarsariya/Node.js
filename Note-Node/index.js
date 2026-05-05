const express = require('express');
const app = express();
const fs = require('fs');

// data read by express
app.use(express.json()); // body json data read
app.use(express.urlencoded({ extended: true })); // body form data read

// ejs setup 
app.set("view engine", "ejs");

// Task File Manager --> create a file for every task (tasks folder)
app.get('/', (req, res) => {
    fs.readdir('./tasks', (e, files) => {
        if (e) throw error;
        res.render('index', { data: files });
    });

});

// method get --> req.params
// method post --> req.body

app.post('/create', (req, res) => {
    //get the data
    let data = `Title: ${req.body.title}\nDetails:${req.body.task}`;

    //create a file
    fs.writeFile(`./tasks/${req.body.title.split(" ").join("-")}.txt`,data,
    (e) => {
        if (e) throw error;
    }
);
    // redirect
    res.redirect('/');
});


// read file
app.get("/files/:filename", (req, res) => {
    fs.readFile(`./tasks/${req.params.filename}`, 'utf-8', (e, data) => {
        if (e) throw error;
        res.render('read', { data: data });
    });
});

// edit file name
// read old file name
app.get("/edit/:filename", (req, res) => {
    let name =req.params.filename;
    res.render("edit", { name });
});

// update file name
app.post("/rename", (req, res) => {
    fs.rename(`./tasks/${req.body.old}`, `./tasks/${req.body.new}`, (e) => {
        if (e) throw error;
        res.redirect("/");
    });
});


app.listen(3000, () => {
  console.log('Server is Running 🏃‍♂️');
});
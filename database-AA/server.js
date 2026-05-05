const express = require("express");
const app = express();
const {default: chalk} = require("chalk");
const cookieParser = require("cookie-parser");
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.get("/", (req, res) => {
    res.cookie("name", "text_user");
  res.send("Server Homepage");
});

// bcrypt
// 1. encrypt
// password => salt(10) => hash => hash + salt
app.get("/register", (req, res) => {
    bcrypt.hash("abc@23", 10, (err, hash) => {
        console.log(hash);  
    });
    res.send("password hash successfully");
});

// 2. descrypt(compare)
app.get("/compare", (req, res) => {
    bcrypt.compare("abc@23","$2b$10$uCYwToixEd0Llk8VL4s7vuIxA8CMZp7xTCSbG4sB076Yu0LXUXkyK", 
      (err, result) => {
        console.log(result);
    });
});

app.get('/create', (req, res) => {
  let email = 'test@user.com';

  let token = jwt.sign({email}, "abcd");

  res.cookie("token", token);
  res.send("Token created and saved.");
});
// website --> server --> website
// login(username, password  || token(username, token save into your browser)) ---> server --> profile
// (login req) saved post (token will send with all req) ---> server ---> saved post
// 401 unauthorized, can't access (cause : token removed form browser)



app.listen(3000, () => {
  console.log(chalk.bgBlue("Server is Running 🏃‍♂️ "));
});
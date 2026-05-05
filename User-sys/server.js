const express = require('express');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('./models/user.model');
const postModel = require('./models/post.model');
const upload = require('./config/multer');
const path = require('path');
const morgan = require('morgan');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.use(cookieParser());

app.use(morgan("dev"));

app.set("view engine", "ejs");

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/signup', (req, res) => {
    res.render('signup');
});

app.get('/profile', auth, async (req, res) => {
    let user = await userModel.findOne({email: req.user.email}).populate('posts');

    console.log(user);
    res.render('profile', { user });
});

app.get('/post', auth, (req, res) => {
    res.render('post');
});

app.get('/edit/:id', auth, async (req, res)=>{
    let post = await postModel.findOne({ _id: req.params.id });

    res.render("edit", {post});
});

// signup --> login --> profile
// create route (signup)
app.post('/create', (req,res) => {
    let { email, fullname, image, password } = req.body;

    // encrypt the password
    bcrypt.hash(password, 10, async (err, hash) => {
        let createUser = await userModel.create({
        email,
        fullname,
        image,
        password: hash,
        });

    });
    res.redirect('/');
});

app.post('/login', async (req, res) => {
    let user = await userModel.findOne({ email: req.body.email });
    
    
    if(!user) return res.send('Something Wrong -- Email');


    bcrypt.compare(req.body.password, user.password, (err, result) => {
        
        if(result) {
            let token = jwt.sign({ email: user.email}, 'aabbcc');
            res.cookie('token', token);
            res.redirect('/profile');
        } else {
            res.send('Something Went Wrong -- Password');
        }
    });
});

app.get('/logout', (req, res) => {
    res.cookie('token', '');
    res.redirect('/');
});

app.post('/post', auth, upload.single('image'), async (req,res) =>{
    let{title, message} = req.body;

    let user = await userModel.findOne({email: req.user.email});
    console.log(req.file.filename);

    let createdPost = await postModel.create({
        title,
        message,
        image: req.file.filename,
        userId: user._id, 
    });
    user.posts.push(createdPost._id);

    await user.save();

    res.redirect('/profile');
});

app.get('/post/:id', auth, async (req, res) => {
    let user = await userModel.findOne({email: req.user.email});
    await postModel.findOneAndDelete({_id: req.params.id}); 

    let numberOfPosts = user.posts.indexOf(req.params.id);
    user.posts.slice(numberOfPosts, 1);
    await user.save();

    res.redirect('/profile');
});

app.post('/edit/:id', auth, async (req,res)=>{
    let{title, message, image} = req.body;

    let post = await postModel.findOneAndUpdate(
        { _id: req.params.id },
        { title, message, image },
        { new: true },
    );
    res.redirect("/profile");
});

// middleware function
function auth (req, res, next) {
    
    let token = req.cookies.token;

    if(!token) return res.send('Access Denied');

    let verified = jwt.verify(token, 'aabbcc');
    
    req.user = verified; // send data to next route

    next();
}

app.listen(3000, () => {
    console.log('✅ Server is Running');
});
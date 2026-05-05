const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/user-sys');

let userSchema = mongoose.Schema({
    email: String,
    password: String,
    fullname: String,
    image: String,
    posts: [{type: mongoose.Schema.Types.ObjectId, ref: 'post'}]
});

module.exports = mongoose.model('user', userSchema);
// multer --> save upload file or photos into server or storage memory
const multer = require('multer');
const crypto = require('crypto');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "../public/uploads"));
  },
  // dowload --> aa.jpg(mobile image), desktop --> aa.jpg(laptop image)
  filename: function (req, file, cb) {
    const uniqueSuffix = crypto.randomBytes(5).toString("hex") + path.extname(file.originalname);
    cb(null, uniqueSuffix)
  }
})

const upload = multer({ storage: storage })

module.exports = upload;
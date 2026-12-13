const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { randomUUID } = require("crypto");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const folders = {
            mainImg: "mainImg",
            detailImg: "detailImg",
            img: "preview"
        };

        const destination = path.join(__dirname, "upload_img", folders[file.fieldname]);
        fs.mkdir(destination, { recursive: true }, err => cb(err, destination));
    },
    filename: (req, file, cb) => {
        cb(null, randomUUID() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

module.exports = upload;
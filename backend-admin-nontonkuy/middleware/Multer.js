const multer = require("multer");
const path = require("path");

// Konfigurasi penyimpanan file
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "../uploads"); // Folder penyimpanan file
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname); // Nama file unik
  },
});

// Filter file yang diizinkan
const fileFilter = (req, file, cb) => {
  if (file.mimetype === "image/jpeg" || file.mimetype === "image/png" || file.mimetype === "video/mp4") {
    cb(null, true);
  } else {
    cb(new Error("Unsupported file type"), false);
  }
};

// Middleware Multer
const upload = multer({
  storage: storage,
  limits: { fileSize: 1024 * 1024 * 10 }, // Maksimum ukuran file: 10MB
  fileFilter: fileFilter,
});

module.exports = upload;

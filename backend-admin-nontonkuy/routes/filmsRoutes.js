const express = require('express');
const multer = require("multer")
const { getAllFilms, getFilmById, addFilm, updateFilm, deleteFilm } = require('../controllers/filmController');
const router = express.Router();

// Konfigurasi multer untuk menyimpan file
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, "uploads/film/"); // Folder tempat menyimpan file
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + "-" + file.originalname); // Penamaan file
    },
  });
  
  const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
      if (file.mimetype === "image/png" || file.mimetype === "image/jpeg" || file.mimetype === "video/mp4") {
        cb(null, true); // Validasi format file
      } else {
        cb(new Error("Invalid file type"));
      }
    },
  });
  


// Route untuk menambahkan film
router.post(
    "/add",
    upload.fields([{ name: "poster_file", maxCount: 1 }, { name: "trailer_file", maxCount: 1 }]),
    (req, res, next) => {
      console.log("Files uploaded: ", req.files); // Log file yang diunggah
      console.log("Body: ", req.body);           // Log data lain
      next(); // Lanjutkan ke handler berikutnya
    },
    addFilm
  );
  router.put(
    '/:id',
    upload.fields([
      { name: 'poster_file', maxCount: 1 },
      { name: 'trailer_file', maxCount: 1 }
    ]),
    (req, res, next) => {
      console.log("Files uploaded: ", req.files);
      console.log("Body: ", req.body);
      next();
    },
    updateFilm
  );
  

router.get('/add', getAllFilms);
router.get('/:id', getFilmById);
router.delete('/:id', deleteFilm);

module.exports = router;

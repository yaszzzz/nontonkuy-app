const express = require("express");
const {
  getAllTheaters,
  getTheaterById,
  addTheater,
  updateTheater,
  deleteTheater,
} = require("../controllers/theaterController");
const multer = require("multer");
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/theater/"); // Folder tempat menyimpan file
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname); // Penamaan file
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === "image/png" ||
      file.mimetype === "image/jpeg" ||
      file.mimetype === "video/mp4"
    ) {
      cb(null, true); // Validasi format file
    } else {
      cb(new Error("Invalid file type"));
    }
  },
});

// Route untuk menambahkan film
router.post(
  "/add",
  upload.fields([
    { name: "foto_theater1", maxCount: 1 },
    { name: "foto_theater2", maxCount: 1 },
    { name: "foto_theater3", maxCount: 1 },
  ]),
  (req, res, next) => {
    try {
      console.log("Files uploaded: ", req.files);
      console.log("Body: ", req.body);

      if (!req.files.foto_theater1) {
        throw new Error("Foto Theater 1 is missing!");
      }

      next(); // Lanjutkan ke handler berikutnya
    } catch (error) {
      res.status(400).send({ error: error.message });
    }
  },
  addTheater
);

router.get("/", getAllTheaters);
router.get("/:id", getTheaterById);
router.put(
  "/:id",
  upload.fields([
    { name: "foto_theater1", maxCount: 1 },
    { name: "foto_theater2", maxCount: 1 },
    { name: "foto_theater3", maxCount: 1 },
  ]),
  (req, res, next) => {
    console.log("Files uploaded: ", req.files);
    console.log("Body: ", req.body);
    next();
  },
  updateTheater
);
router.delete("/:id", deleteTheater);

module.exports = router;

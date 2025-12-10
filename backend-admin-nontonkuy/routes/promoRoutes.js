const express = require("express");
const multer = require("multer");
const path = require("path");
const {
  getAllPromos,
  addPromo,
  updatePromo,
  deletePromo,
  getPromoById,
} = require("../controllers/promoController");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads/promo/"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/png", "image/jpeg", "video/mp4"];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`Invalid file type: ${file.mimetype}. Only PNG, JPEG, and MP4 are allowed.`));
    }
  },
});

const handleUploadErrors = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: "Multer error", details: err.message });
  } else if (err) {
    return res.status(400).json({ error: "File upload error", details: err.message });
  }
  next();
};

router.post(
  "/",
  upload.fields([{ name: "slide1", maxCount: 1 }, { name: "slide2", maxCount: 1 }]),
  handleUploadErrors,
  addPromo
);

router.get("/", getAllPromos);
router.put(
  "/:id",
  upload.fields([{ name: "slide1", maxCount: 1 }, { name: "slide2", maxCount: 1 }]),
  handleUploadErrors,
  updatePromo
);
router.delete("/:id", deletePromo);
router.get("/:id", getPromoById);

module.exports = router;

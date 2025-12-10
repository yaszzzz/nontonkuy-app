require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require('path');

const authRoutes = require("./routes/authRoutes");
const filmRoutes = require("./routes/filmsRoutes");
const promoRoutes = require('./routes/promoRoutes');
const scheduleRoutes = require('./routes/scheduleRoutes');
const theaterRoutes = require('./routes/theaterRoutes');

const pool = require("./models/db"); 

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads/film', express.static(path.join(__dirname, 'uploads/film')));

// untuk periksa koneksi kedatabase
pool.query("SELECT NOW()", (err, res) => {
    if (err) {
        console.error("Error connecting to the database:", err);
    } else {
        console.log("Connected to the database at:", res.rows[0].now);
    }
});
// Middleware untuk folder uploads
app.use("/uploads", express.static("uploads"));


app.use("/api", authRoutes);
app.use('/films', filmRoutes);
app.use('/promos', promoRoutes);
app.use('/schedules', scheduleRoutes);
app.use('/theaters', theaterRoutes);

// erorr handling 
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Something went wrong!", error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

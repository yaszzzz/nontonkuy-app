const pool = require('../models/db')

const getAllFilms = async (req, res) => {
    try {
      const result = await pool.query('SELECT * FROM film');
      res.json(result.rows);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  };
  
  // Ambil film berdasarkan ID
  const getFilmById = async (req, res) => {
    try {
      const { id } = req.params;
      const result = await pool.query('SELECT * FROM film WHERE id = $1', [id]);
  
      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Film not found' });
      }
      res.json(result.rows[0]);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  };
  
  // Tambah film baru
  const addFilm = async (req, res) => {
    try {
      const { title, genre, overview, director, writer, release_date, cast_film, running_time, detail ,link} = req.body;
      
      const posterFile = req.files.poster_file ? req.files.poster_file[0].path : null;
      const trailerFile = req.files.trailer_file ? req.files.trailer_file[0].path : null;
      
      if (!posterFile || !trailerFile) {
        return res.status(400).json({ message: 'Poster and trailer files are required.' });
    }

      const result = await pool.query(
        `INSERT INTO film (title, genre, poster_file, trailer_file, overview, director, writer, release_date, cast_film, running_time, detail) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
        [title, genre, posterFile, trailerFile, overview, director, writer, release_date, cast_film, running_time, detail]
      );
      console.log("Database insert result: ", result.rows);

      res.status(201).json(result.rows[0]);
    } catch (err) {
      console.error(err.message); // Cetak pesan error
      console.error(err.stack);   // Cetak stack trace error
      res.status(500).json({ error: "Server error", details: err.message });
    }
  };
  
  // Update film
  const updateFilm = async (req, res) => {
    try {
      const { id } = req.params;
      const { title, genre, overview, director, writer, release_date, cast_film, running_time, detail } = req.body;
  
      const posterFile = req.files?.poster_file?.[0]?.path || null;
      const trailerFile = req.files?.trailer_file?.[0]?.path || null;
  
      // Ambil film lama
      const existingFilm = await pool.query('SELECT * FROM film WHERE id = $1', [id]);
      if (existingFilm.rows.length === 0) {
        return res.status(404).json({ message: "Film not found" });
      }
  
      const updatedPosterFile = posterFile || existingFilm.rows[0].poster_file;
      const updatedTrailerFile = trailerFile || existingFilm.rows[0].trailer_file;
  
      const result = await pool.query(
        `UPDATE film 
         SET title = $1, genre = $2, poster_file = $3, trailer_file = $4, overview = $5, 
             director = $6, writer = $7, release_date = $8, cast_film = $9, running_time = $10, detail = $11 
         WHERE id = $12 RETURNING *`,
        [title, genre, updatedPosterFile, updatedTrailerFile, overview, director, writer, release_date, cast_film, running_time, detail, id]
      );
  
      res.json(result.rows[0]);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  };
  
  
  // Hapus film
  const deleteFilm = async (req, res) => {
    try {
      const { id } = req.params;
      const result = await pool.query('DELETE FROM film WHERE id = $1 RETURNING *', [id]);
  
      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Film not found' });
      }
  
      res.json({ message: 'Film deleted successfully', film: result.rows[0] });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  };
  
  module.exports = {
    getAllFilms,
    getFilmById,
    addFilm,
    updateFilm,
    deleteFilm,
  };
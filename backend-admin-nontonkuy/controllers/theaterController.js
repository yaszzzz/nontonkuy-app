const pool = require('../models/db');

// Ambil semua theater
const getAllTheaters = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM theater');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Ambil theater berdasarkan ID
const getTheaterById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM theater WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Theater not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Tambah theater baru
const addTheater = async (req, res) => {
  try {
    const { name_theater1, name_theater2, name_theater3 } = req.body;
   
    const fotoTheater1 = req.files.foto_theater1 ? req.files.foto_theater1[0].path : null;
    const fotoTheater2 = req.files.foto_theater2 ? req.files.foto_theater2[0].path : null;
    const fotoTheater3 = req.files.foto_theater3 ? req.files.foto_theater3[0].path : null;
    

    if (!fotoTheater1 || !fotoTheater2 || !fotoTheater3) {
      return res.status(400).json({ message: 'foto_theater1 and foto_theater2 and foto_theater3 files are required.' });
    }
    const result = await pool.query(
      `INSERT INTO theater (name_theater1, name_theater2, name_theater3, foto_theater1,foto_theater2, foto_theater3 ) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [name_theater1, name_theater2, name_theater3, fotoTheater1, fotoTheater2, fotoTheater3]
    );
    console.log("Database insert result: ", result.rows);

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    console.error(err.stack);
    res.status(500).send('Server error');
  }
};

// Update theater
const updateTheater = async (req, res) => {
  try {
    const { id } = req.params;
    const { name_theater1, name_theater2, name_theater3 } = req.body;

    const fotoTheater1 = req.files?.foto_theater1?.[0].path || null;
    const fotoTheater2 = req.files?.foto_theater2?.[0].path || null;
    const fotoTheater3 = req.files?.foto_theater3?.[0].path || null;

    const existingTheater = await pool.query('SELECT * FROM theater WHERE id = $1', [id]);
      if (existingTheater.rows.length === 0) {
        return res.status(404).json({ message: "Film not found" });
      }
    
      const updatedFotoTheater1 = fotoTheater1 || existingTheater.rows[0].foto_theater1;
      const updatedFotoTheater2 = fotoTheater2 || existingTheater.rows[0].foto_theater2;
      const updatedFotoTheater3 = fotoTheater3 || existingTheater.rows[0].foto_theater3;


    const result = await pool.query(
      `UPDATE theater SET name_theater1 = $1, name_theater2 = $2, name_theater3 = $3, foto_theater1 = $4 , foto_theater2 = $5, foto_theater3 = $6
       WHERE id = $7 RETURNING *`,
      [name_theater1, name_theater2, name_theater3, updatedFotoTheater1, updatedFotoTheater2, updatedFotoTheater3, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Theater not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Hapus theater
const deleteTheater = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM theater WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Theater not found' });
    }

    res.json({ message: 'Theater deleted successfully', theater: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

module.exports = {
  getAllTheaters,
  getTheaterById,
  addTheater,
  updateTheater,
  deleteTheater,
};

const pool = require('../models/db');

const getAllPromos = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM promo');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

const getPromoById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM promo WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Promo not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

const addPromo = async (req, res) => {
  try {
    const slide_1 = req.files.slide1 ? req.files.slide1[0].path : null;
    const slide_2 = req.files.slide2 ? req.files.slide2[0].path : null;

    if (!slide_1 || !slide_2) {
      return res.status(400).json({ message: 'slide1 and slide2 files are required.' });
    }

    const result = await pool.query(
      `INSERT INTO promo (slide1, slide2) VALUES ($1, $2) RETURNING *`,
      [slide_1, slide_2]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};

const updatePromo = async (req, res) => {
  try {
    const { id } = req.params;

    // Periksa apakah promo dengan ID tersebut ada
    const existingPromo = await pool.query('SELECT * FROM promo WHERE id = $1', [id]);
    if (existingPromo.rows.length === 0) {
      return res.status(404).json({ message: 'Promo not found' });
    }

    // Validasi file yang diunggah
    const slide_1 = req.files?.slide1?.[0]?.path || existingPromo.rows[0].slide1;
    const slide_2 = req.files?.slide2?.[0]?.path || existingPromo.rows[0].slide2;

    console.log("Updating promo:", { id, slide_1, slide_2 });

    // Update promo
    const result = await pool.query(
      `UPDATE promo 
       SET slide1 = $1, slide2 = $2 
       WHERE id = $3 RETURNING *`,
      [slide_1, slide_2, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error updating promo:", err.message);
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};



const deletePromo = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM promo WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Promo not found' });
    }

    res.json({ message: 'Promo deleted successfully', promo: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

module.exports = { getAllPromos, getPromoById, addPromo, updatePromo, deletePromo };

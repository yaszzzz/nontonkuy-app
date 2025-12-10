const pool = require("../models/db");

// Ambil semua schedule
const getAllSchedules = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        s.id, 
        f.title AS film_name, 
        s.theme, 
        s.time1, 
        s.time2, 
        s.time3, 
        t1.name_theater1 AS theater1_name,
        t2.name_theater1 AS theater2_name,
        t3.name_theater1 AS theater3_name
      FROM 
        schedule s
      LEFT JOIN film f ON s.film_id = f.id
      LEFT JOIN theater t1 ON s.theater1 = t1.id
      LEFT JOIN theater t2 ON s.theater2 = t2.id
      LEFT JOIN theater t3 ON s.theater3 = t3.id
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};


// Ambil schedule berdasarkan ID
const getScheduleById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`
      SELECT 
        s.id, 
        f.title AS film_name, 
        s.theme, 
        s.time1, 
        s.time2, 
        s.time3, 
        t1.name_theater1 AS theater1_name,
        t2.name_theater1 AS theater2_name,
        t3.name_theater1 AS theater3_name
      FROM 
        schedule s
      LEFT JOIN film f ON s.film_id = f.id
      LEFT JOIN theater t1 ON s.theater1 = t1.id
      LEFT JOIN theater t2 ON s.theater2 = t2.id
      LEFT JOIN theater t3 ON s.theater3 = t3.id
      WHERE s.id = $1
    `, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};


// Tambah schedule baru
const addSchedule = async (req, res) => {
  try {
    const { film_name, theme, time1, time2, time3, theater1, theater2, theater3 } = req.body;

    const sanitizedTime1 = time1 || null;
    const sanitizedTime2 = time2 || null;
    const sanitizedTime3 = time3 || null;

    // Cari ID film berdasarkan nama
    const filmResult = await pool.query(`SELECT id FROM film WHERE title = $1`, [film_name]);
    if (filmResult.rows.length === 0) {
      return res.status(404).json({ error: "Film not found" });
    }
    const film_id = filmResult.rows[0].id;

    // Cari ID untuk masing-masing theater
    const theaterIds = await Promise.all(
      [theater1, theater2, theater3].map(async (theaterName) => {
        if (!theaterName) return null;
    
        const theaterResult = await pool.query(
          `SELECT id FROM theater WHERE name_theater1 = $1 OR name_theater2 = $1 OR name_theater3 = $1`,
          [theaterName]
        );
    
        if (theaterResult.rows.length === 0) {
          throw new Error(`Theater "${theaterName}" not found`);
        }
    
        return theaterResult.rows[0].id;
      })
    );
    

    const result = await pool.query(
      `INSERT INTO schedule (film_id, theme, time1, time2, time3, theater1, theater2, theater3) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [film_id, theme, sanitizedTime1, sanitizedTime2, sanitizedTime3, ...theaterIds]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send(err.message);
  }
};

// Update schedule
const updateSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const { film_name, theme, time1, time2, time3, theater1, theater2, theater3 } = req.body;

    const sanitizedTime1 = time1 || null;
    const sanitizedTime2 = time2 || null;
    const sanitizedTime3 = time3 || null;

    // Cari ID film berdasarkan nama
    const filmResult = await pool.query(`SELECT id FROM film WHERE title = $1`, [film_name]);
    if (filmResult.rows.length === 0) {
      return res.status(404).json({ error: "Film not found" });
    }
    const film_id = filmResult.rows[0].id;

    // Cari ID untuk masing-masing theater
    const theaterIds = await Promise.all(
      [theater1, theater2, theater3].map(async (theaterName) => {
        if (!theaterName) return null;
    
        const theaterResult = await pool.query(
          `SELECT id FROM theater WHERE name_theater1 = $1 OR name_theater2 = $1 OR name_theater3 = $1`,
          [theaterName]
        );
    
        if (theaterResult.rows.length === 0) {
          throw new Error(`Theater "${theaterName}" not found`);
        }
    
        return theaterResult.rows[0].id;
      })
    );
    

    const result = await pool.query(
      `UPDATE schedule 
       SET film_id = $1, theme = $2, time1 = $3, time2 = $4, time3 = $5, theater1 = $6, theater2 = $7, theater3 = $8 
       WHERE id = $9 RETURNING *`,
      [film_id, theme, sanitizedTime1, sanitizedTime2, sanitizedTime3, ...theaterIds, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send(err.message);
  }
};

// Hapus schedule
const deleteSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM schedule WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    res.json({
      message: "Schedule deleted successfully",
      schedule: result.rows[0],
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};

module.exports = {
  getAllSchedules,
  getScheduleById,
  addSchedule,
  updateSchedule,
  deleteSchedule,
};

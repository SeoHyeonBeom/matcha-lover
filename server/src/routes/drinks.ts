import { Router } from 'express';
import { pool } from '../db.js';

export const router = Router();

// GET /api/drinks/search?q=strawberry&lat=30.6&lng=-96.3&radius_km=25
router.get('/search', async (req, res) => {
  const q = String(req.query.q || '').trim();
  const lat = Number(req.query.lat || 0);
  const lng = Number(req.query.lng || 0);
  const radiusKm = Number(req.query.radius_km || 50);

  try {
    const params: any[] = [];
    let where = `d.is_matcha = true`;

    if (q) {
      params.push(`%${q}%`);
      where += ` AND (d.name ILIKE $${params.length} OR d.ingredients ILIKE $${params.length})`;
    }

    params.push(lat, lng, radiusKm);
    const sql = `
      SELECT d.id, d.name, d.description, d.avg_rating, d.photo_url,
             c.id as cafe_id, c.name as cafe_name, c.lat, c.lng,
             ( 6371 * acos(
                cos(radians($${params.length-2})) * cos(radians(c.lat)) * cos(radians(c.lng) - radians($${params.length-1})) +
                sin(radians($${params.length-2})) * sin(radians(c.lat))
             )) AS distance_km
      FROM drinks d
      JOIN cafes c ON d.cafe_id = c.id
      WHERE ${where}
      HAVING ( 6371 * acos(
                cos(radians($${params.length-2})) * cos(radians(c.lat)) * cos(radians(c.lng) - radians($${params.length-1})) +
                sin(radians($${params.length-2})) * sin(radians(c.lat))
             )) <= $${params.length}
      ORDER BY distance_km ASC, d.avg_rating DESC
      LIMIT 50;
    `;

    const { rows } = await pool.query(sql, params);
    res.json(rows);
  } catch (e: any) {
    console.error(e);
    res.status(500).json({ error: 'Search failed' });
  }
});

// POST /api/drinks/:id/reviews { rating: number, comment?: string }
router.post('/:id/reviews', async (req, res) => {
  const id = Number(req.params.id);
  const { rating, comment } = req.body;

  if (!rating || rating < 1 || rating > 5) return res.status(400).json({ error: 'Invalid rating' });

  try {
    await pool.query('BEGIN');
    await pool.query(
      `INSERT INTO reviews(drink_id, rating, comment) VALUES ($1,$2,$3)`,
      [id, rating, comment || null]
    );
    const { rows } = await pool.query(
      `UPDATE drinks d
       SET avg_rating = sub.avg
       FROM (
         SELECT drink_id, AVG(rating)::numeric(3,2) AS avg
         FROM reviews WHERE drink_id = $1 GROUP BY drink_id
       ) sub
       WHERE d.id = sub.drink_id
       RETURNING d.*;`,
      [id]
    );
    await pool.query('COMMIT');
    res.json(rows[0]);
  } catch (e: any) {
    await pool.query('ROLLBACK');
    console.error(e);
    res.status(500).json({ error: 'Review failed' });
  }
});

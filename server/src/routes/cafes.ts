import { Router } from 'express';
import { pool } from '../db.js';

export const router = Router();

router.get('/', async (req, res) => {
  const lat = Number(req.query.lat || 0);
  const lng = Number(req.query.lng || 0);
  const radiusKm = Number(req.query.radius_km || 50);

  try {
    const sql = `
      SELECT c.*, (
        6371 * acos(
          cos(radians($1)) * cos(radians(c.lat)) * cos(radians(c.lng) - radians($2)) +
          sin(radians($1)) * sin(radians(c.lat))
        )
      ) AS distance_km
      FROM cafes c
      HAVING (
        6371 * acos(
          cos(radians($1)) * cos(radians(c.lat)) * cos(radians(c.lng) - radians($2)) +
          sin(radians($1)) * sin(radians(c.lat))
        )
      ) <= $3
      ORDER BY distance_km ASC
      LIMIT 50;
    `;
    const { rows } = await pool.query(sql, [lat, lng, radiusKm]);
    res.json(rows);
  } catch (e: any) {
    console.error(e);
    res.status(500).json({ error: 'List cafes failed' });
  }
});

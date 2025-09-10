import express from 'express';
import cors from 'cors';
import { router as drinkRoutes } from './routes/drinks.js';
import { router as cafeRoutes } from './routes/cafes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/drinks', drinkRoutes);
app.use('/api/cafes', cafeRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));

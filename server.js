import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';

const ALLOWED_TYPES = ['Image', 'PDF', 'Video', 'Audio', 'Excel', 'CSV', 'NumPy', 'Pandas', 'Python'];

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./dashboard.db', (err) => {
  if (err) {
    console.error('Failed to open database:', err.message);
    process.exit(1);
  }
});

db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS materials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      day INTEGER NOT NULL,
      type TEXT NOT NULL,
      url TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`
  );
});

const runAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve({ lastID: this.lastID });
    });
  });

const allAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });

app.get('/api/dashboard', async (req, res) => {
  try {
    const totalRows = await allAsync('SELECT type, COUNT(*) AS count FROM materials GROUP BY type');
    const dayRows = await allAsync('SELECT day, type, COUNT(*) AS count FROM materials GROUP BY day, type ORDER BY day ASC');
    const uniqueDays = await allAsync('SELECT DISTINCT day FROM materials');

    const counts = ALLOWED_TYPES.reduce((acc, type) => ({ ...acc, [type]: 0 }), {});
    totalRows.forEach((row) => {
      if (counts[row.type] !== undefined) {
        counts[row.type] = row.count;
      }
    });

    const daySummaryMap = new Map();
    dayRows.forEach((row) => {
      if (!daySummaryMap.has(row.day)) {
        daySummaryMap.set(row.day, {
          day: row.day,
          total: 0,
          counts: ALLOWED_TYPES.reduce((acc, type) => ({ ...acc, [type]: 0 }), {}),
        });
      }
      const summary = daySummaryMap.get(row.day);
      summary.counts[row.type] = row.count;
      summary.total += row.count;
    });

    const days = Array.from(daySummaryMap.values()).sort((a, b) => a.day - b.day);
    const totalMaterials = Object.values(counts).reduce((sum, value) => sum + value, 0);
    const totalDays = uniqueDays.length;

    res.json({ totalDays, totalMaterials, counts, days });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to load dashboard summary.' });
  }
});

app.post('/api/materials', async (req, res) => {
  const { day, type, url } = req.body;
  const parsedDay = Number(day);

  if (!Number.isInteger(parsedDay) || parsedDay < 1) {
    return res.status(400).json({ error: 'Day number must be a positive integer.' });
  }

  if (!ALLOWED_TYPES.includes(type)) {
    return res.status(400).json({ error: 'Invalid content type provided.' });
  }

  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'A valid URL must be provided.' });
  }

  try {
    const { lastID } = await runAsync('INSERT INTO materials (day, type, url) VALUES (?, ?, ?)', [parsedDay, type, url]);
    res.json({ id: lastID, day: parsedDay, type, url });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to save material.' });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Dashboard API server running on http://localhost:${PORT}`);
});

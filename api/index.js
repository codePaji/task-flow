import express from 'express'; import cors from 'cors'; import db from './db.js'; const app = express(); app.use(cors()); app.get('/api/tasks', (req, res) => { res.json(db.prepare('SELECT * FROM tasks').all()); }); app.listen(3001, () => console.log('TaskFlow API on 3001'));

// Validate status

// CORS handling

// 404 response

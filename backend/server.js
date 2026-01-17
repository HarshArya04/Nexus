import express, { json } from 'express';
import cors from 'cors';
const app = express();
const PORT = 5000;

app.use(cors());
app.use(json());

// In-memory "database" for the hackathon
let skills = [
  { id: 1, name: "Harsh", skill: "React Specialist", lat: 30.6942, lng: 76.8606, type: "offer" }
];

app.get('/api/skills', (req, res) => {
  res.json(skills);
});

app.post('/api/skills', (req, res) => {
  const newSkill = { id: Date.now(), ...req.body };
  skills.push(newSkill);
  res.status(201).json(newSkill);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
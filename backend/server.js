import express, { json } from 'express';
import cors from 'cors';
const app = express();
const PORT = 5000;

app.use(cors());
app.use(json());

// In-memory "database" for the hackathon
let skills = [
  // --- CODING CATEGORY ---
  { 
    id: 1, 
    name: "Harsh Kumar", 
    skill: "React & Tailwind", 
    category: "Coding", 
    lat: 30.6942, 
    lng: 76.8606, 
    type: "offer", 
    isOnline: true,
    bio: "SDET Trainee specializing in modern frontend architectures.",
    contact: "+91 98765 43210"
  },
  { 
    id: 2, 
    name: "Anjali Sharma", 
    skill: "Python for Data Science", 
    category: "Coding", 
    lat: 30.7042, 
    lng: 76.7179, // Near Chandigarh
    type: "offer", 
    isOnline: false,
    bio: "Learn Machine Learning and Data Analysis from scratch.",
    contact: "+91 99876 54321"
  },
  { 
    id: 3, 
    name: "Rahul Gupta", 
    skill: "Java Backend", 
    category: "Coding", 
    lat: 30.6842, 
    lng: 76.8506, 
    type: "offer", 
    isOnline: true,
    bio: "Expert in Spring Boot and Microservices architecture.",
    contact: "+91 97654 32109"
  },

  // --- ACADEMIC CATEGORY ---
  { 
    id: 4, 
    name: "Dr. Sunita Devi", 
    skill: "Organic Photochemistry", 
    category: "Academic", 
    lat: 30.6900, 
    lng: 76.8600, 
    type: "offer", 
    isOnline: false,
    bio: "Master the Jablonski diagram and molecular transitions.",
    contact: "+91 96543 21098"
  },
  { 
    id: 5, 
    name: "Vikas Singh", 
    skill: "Advanced Mathematics", 
    category: "Academic", 
    lat: 30.7333, 
    lng: 76.7794, 
    type: "offer", 
    isOnline: true,
    bio: "JEE/NEET preparation and Calculus specialist.",
    contact: "+91 95432 10987"
  },

  // --- HOBBIES CATEGORY ---
  { 
    id: 6, 
    name: "Ishaan", 
    skill: "Acoustic Guitar", 
    category: "Hobbies", 
    lat: 30.7100, 
    lng: 76.8400, 
    type: "offer", 
    isOnline: true,
    bio: "Learn fingerstyle guitar and music theory online.",
    contact: "+91 94321 09876"
  },
  { 
    id: 7, 
    name: "Mehak", 
    skill: "Yoga & Wellness", 
    category: "Hobbies", 
    lat: 30.6700, 
    lng: 76.8300, 
    type: "offer", 
    isOnline: false,
    bio: "Holistic yoga sessions for physical and mental health.",
    contact: "+91 93210 98765"
  }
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
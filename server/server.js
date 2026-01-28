const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
<<<<<<< HEAD
=======
const http = require('http');
const { Server } = require('socket.io');
>>>>>>> admin_side

// Route Files
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const studentRoutes = require('./routes/studentRoutes');
const trainerRoutes = require('./routes/trainerRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
<<<<<<< HEAD
mongoose.connect((process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/lms'))
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log('MongoDB connection error:', err));

// Middleware
app.use(cors());
=======
mongoose
  .connect(process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/lms')
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log('MongoDB connection error:', err));

// Middleware
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-auth-token'],
  })
);
>>>>>>> admin_side
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
<<<<<<< HEAD
    res.send('LMS API is running');
=======
  res.send('LMS API is running');
>>>>>>> admin_side
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/trainer', trainerRoutes);

<<<<<<< HEAD
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
=======
// --- Socket.IO for real-time Recent Activity ---
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  },
});

app.set('io', io);

io.on('connection', (socket) => {
  // You can add auth checks here later if needed
  socket.on('disconnect', () => {});
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
>>>>>>> admin_side
});

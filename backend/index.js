const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');

dotenv.config();

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(helmet());
app.use(cors({
    origin: process.env.FRONTEND_ORIGIN_PORT, 
    credentials: true
}));

const authRoutes = require('./routes/auth-route');
const fileRoutes = require('./routes/files-route');
const logRoutes = require('./routes/logs-route');


connectDB();


app.use('/api/auth', authRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/logs', logRoutes);
app.get('/', (req, res) => {
    res.send(`API is running...`);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

// connect DB
connectDB(process.env.MONGO_URI)
  .then(() => console.log('Mongo connected'))
  .catch(err => {
    console.error(err);
    process.exit(1);
  });

// routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/profiles', require('./routes/profiles'));
app.use('/api/matches', require('./routes/matches'));
app.use('/api/messages', require('./routes/messages'));

// health
app.get('/api/health', (req,res) => res.json({ ok:true }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on ${PORT}`));

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const notesRoutes = require('./routes/notes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json()); // parse JSON bodies

// connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('MongoDB connected'))
    .catch(err => {
        console.error('MongoDB connection error:', err.message);
        process.exit(1);
    });

// routes
app.use('/api/notes', notesRoutes);

// small health route
app.get('/', (req, res) => res.send('Server is up'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

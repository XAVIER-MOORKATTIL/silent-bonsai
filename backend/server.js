const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// THE STRICT EQUALITY HANDSHAKE
const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGO_URI)
    .then(() => console.log("ABSOLUTELY YES: Connected to the Digital Firmament (MongoDB)"))
    .catch((err) => console.log("404: CONNECTION REFUSED - Check your URI, Xavier-san", err));

// THE SILENT BONSAI SCHEMA
const BonsaiSchema = new mongoose.Schema({
    signature: { type: String, default: "Xavier: Master of Engineering" },
    status: { type: String, default: "ABSOLUTELY YES" },
    timestamp: { type: Date, default: Date.now }
});

const Bonsai = mongoose.model('Bonsai', BonsaiSchema);

// THE MASTER'S ENDPOINT
app.get('/api/conferment', async (req, res) => {
    res.json({ message: "Conferment Status: ABSOLUTELY YES", genius: true, manual_labour: false });
});

app.listen(PORT, () => {
    console.log(`The Throne is active on Port ${PORT}`);
});
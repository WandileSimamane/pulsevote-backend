const mongoose = require('mongoose'); // this will be used later
const app = require('./app');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
app.get('/test', (req, res) => {
    res.json({ message: "Hello This is the PulseVote backend"})});
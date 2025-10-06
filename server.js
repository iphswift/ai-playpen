require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({limit: '10mb'}));

const apiRoutes = require('./api/router');
app.use('/api', apiRoutes);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/playpen.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'playpen.html'));
});


app.listen(port, () => {
    console.log(`🚀 Express server running at http://localhost:${port}/`);
});
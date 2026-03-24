const express = require('express');
const path = require('path');
const dataController = require('./controller/indexController');
const homeController = require('./controller/homeController');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'view'));
app.use(express.static('view'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'view', 'index.html'));
});

app.get('/home', homeController.getHome);

app.get('/api/data', dataController.getData);

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});
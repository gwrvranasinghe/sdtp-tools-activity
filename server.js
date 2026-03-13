const express = require('express');
const app = express();
const path = require('path');

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
   res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/greet', (req, res) => {
    const name = req.body.userName;
    res.redirect(`/hello?user=${name}`);
});

app.get('/hello', (req, res) => {
    const name = req.query.user;
    res.send(`<h1>Hello, ${name}!</h1><a href="/">Go Back</a>`);
});

app.listen(3000, () => {
    console.log('Server is running! Go to http://localhost:3000');
});
// console.log("hello, node.js");
const express = require('express'); 
const app = express(); 
const PORT = 3000; 
app.get('/', (req, res) => { 
    res.send('Hello World'); 
}); 
app.listen(PORT, () => { 
    console.log('Server running at http://localhost:${PORT}'); 
});

app.get('/about', (req, res) => {
  res.json({ message: 'About page' });
});

app.get('/contact', (req, res) => {
  res.json({ email: 'test@example.com' });
});

app.get('/services', (req, res) => {
  res.json({ services: ['Web Dev', 'API Dev'] });
});
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const dataFile = path.join(__dirname, 'data.json');
const messagesFile = path.join(__dirname, 'messages.json');

if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify([]));
}
if (!fs.existsSync(messagesFile)) {
  fs.writeFileSync(messagesFile, JSON.stringify([]));
}

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === '#TonY@AMai@2026') {
    res.json({ success: true, token: 'fake-jwt-token-123' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

app.get('/api/applications', (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  res.json(data);
});

app.post('/api/applications', (req, res) => {
  const newApp = { ...req.body, id: Date.now().toString(), date: new Date().toISOString() };
  const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  data.push(newApp);
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
  res.json({ success: true, message: 'Application submitted!' });
});

app.put('/api/applications/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  const index = data.findIndex(app => app.id === id);
  
  if (index !== -1) {
    data[index].status = status;
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
    res.json({ success: true, message: 'Status updated' });
  } else {
    res.status(404).json({ success: false, message: 'Application not found' });
  }
});

app.delete('/api/applications/:id', (req, res) => {
  const { id } = req.params;
  let data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  const filteredData = data.filter(app => app.id !== id);
  
  if (data.length !== filteredData.length) {
    fs.writeFileSync(dataFile, JSON.stringify(filteredData, null, 2));
    res.json({ success: true, message: 'Application deleted' });
  } else {
    res.status(404).json({ success: false, message: 'Application not found' });
  }
});

app.post('/api/contact', (req, res) => {
  const newMessage = { ...req.body, id: Date.now().toString(), date: new Date().toISOString() };
  const data = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
  data.push(newMessage);
  fs.writeFileSync(messagesFile, JSON.stringify(data, null, 2));
  res.json({ success: true, message: 'Message sent!' });
});

app.get('/api/contact', (req, res) => {
  const data = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
  res.json(data);
});

app.delete('/api/contact/:id', (req, res) => {
  const { id } = req.params;
  let data = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
  const filteredData = data.filter(msg => msg.id !== id);
  
  if (data.length !== filteredData.length) {
    fs.writeFileSync(messagesFile, JSON.stringify(filteredData, null, 2));
    res.json({ success: true, message: 'Message deleted' });
  } else {
    res.status(404).json({ success: false, message: 'Message not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

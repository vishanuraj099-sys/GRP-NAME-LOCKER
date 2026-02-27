const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const sessions = new Map();
const userData = new Map();

app.get('/api/session/init', (req, res) => {
    const userId = Math.random().toString(36).substring(2, 10);
    sessions.set(userId, {});
    userData.set(userId, { groups: [] });
    res.json({ success: true, userId: userId });
});

app.get('/api/user/data', (req, res) => {
    const sessionId = req.headers['x-session-id'];
    const data = userData.get(sessionId) || { groups: [] };
    res.json({ success: true, groups: data.groups });
});

app.post('/api/user/save', (req, res) => {
    const sessionId = req.headers['x-session-id'];
    const { groups } = req.body;
    userData.set(sessionId, { groups: groups });
    res.json({ success: true });
});

app.get('/api/session/active-users', (req, res) => {
    res.json({ count: sessions.size });
});

app.post('/api/start', (req, res) => {
    res.json({ success: true });
});

app.post('/api/stop', (req, res) => {
    res.json({ success: true });
});

app.get('/api/logs', (req, res) => {
    res.json([]);
});

app.post('/api/get-members', (req, res) => {
    const members = [];
    for(let i = 1; i <= 10; i++) {
        members.push({
            id: i.toString(),
            name: 'User ' + i,
            isAdmin: i < 3
        });
    }
    res.json({ success: true, members: members });
});

app.post('/api/apply-nickname-selected', (req, res) => {
    res.json({ success: true });
});

app.post('/api/session/new', (req, res) => {
    res.json({ success: true });
});

app.post('/api/session/logout', (req, res) => {
    res.json({ success: true });
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Mock user database
const users = [
    { 
        id: 1, 
        username: 'john_doe', 
        email: 'john@devops.com', 
        role: 'customer',
        joinDate: '2023-01-15',
        lastLogin: new Date().toISOString()
    },
    { 
        id: 2, 
        username: 'jane_admin', 
        email: 'jane@devops.com', 
        role: 'admin',
        joinDate: '2022-08-10',
        lastLogin: new Date().toISOString()
    },
    {
        id: 3,
        username: 'mike_devops',
        email: 'mike@devops.com',
        role: 'devops-engineer',
        joinDate: '2023-05-20',
        lastLogin: new Date().toISOString()
    },
    {
        id: 4,
        username: 'sarah_dev',
        email: 'sarah@devops.com', 
        role: 'developer',
        joinDate: '2023-03-12',
        lastLogin: new Date().toISOString()
    }
];

app.get('/health', (req, res) => {
    res.json({ 
        status: 'User service is healthy', 
        timestamp: new Date().toISOString(),
        service: 'user-service',
        activeUsers: users.length
    });
});

app.get('/api/users', (req, res) => {
    console.log('👥 Fetching all users...');
    // Don't return sensitive data in real apps
    const safeUsers = users.map(user => ({
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        joinDate: user.joinDate
    }));
    
    res.json({ 
        users: safeUsers, 
        service: 'user-service', 
        timestamp: new Date().toISOString(),
        total: users.length
    });
});

app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (user) {
        console.log(`👥 Fetching user ${req.params.id}`);
        const { password, ...safeUser } = user;
        res.json(safeUser);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

app.post('/api/users/login', (req, res) => {
    const { username } = req.body;
    const user = users.find(u => u.username === username);
    if (user) {
        console.log(`🔐 User ${username} logged in`);
        res.json({ 
            success: true, 
            user: { id: user.id, username: user.username, role: user.role },
            token: 'mock-jwt-token-' + Date.now()
        });
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

app.get('/api/users/role/:role', (req, res) => {
    const roleUsers = users.filter(u => u.role === req.params.role);
    res.json({
        role: req.params.role,
        users: roleUsers.map(u => ({ id: u.id, username: u.username, email: u.email })),
        count: roleUsers.length
    });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
    console.log(`👥 User service running on port ${PORT}`);
});

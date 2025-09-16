const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();

app.use(cors());
app.use(express.json());

const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || 'http://product-service';
const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://user-service';

app.get('/health', (req, res) => {
    res.json({ 
        status: 'Frontend service is healthy', 
        timestamp: new Date().toISOString(),
        service: 'frontend-service'
    });
});

app.get('/', (req, res) => {
    res.send(`
        <html>
            <head><title>DevOps E-Commerce Platform</title></head>
            <body style="font-family: Arial, sans-serif; margin: 40px;">
                <h1>🚀 Kubernetes Microservices Demo</h1>
                <h2>E-Commerce Platform</h2>
                <div id="products"></div>
                <div id="users"></div>
                <script>
                    // Fetch products
                    fetch('/api/products')
                        .then(response => response.json())
                        .then(data => {
                            document.getElementById('products').innerHTML = 
                                '<h3>📦 Products from Product Service:</h3><pre>' + 
                                JSON.stringify(data, null, 2) + '</pre>';
                        })
                        .catch(err => {
                            document.getElementById('products').innerHTML = 
                                '<h3>❌ Products Service Unavailable</h3>';
                        });
                    
                    // Fetch users
                    fetch('/api/users')
                        .then(response => response.json())
                        .then(data => {
                            document.getElementById('users').innerHTML = 
                                '<h3>👥 Users from User Service:</h3><pre>' + 
                                JSON.stringify(data, null, 2) + '</pre>';
                        })
                        .catch(err => {
                            document.getElementById('users').innerHTML = 
                                '<h3>❌ User Service Unavailable</h3>';
                        });
                </script>
            </body>
        </html>
    `);
});

// Proxy to Product Service
app.get('/api/products', async (req, res) => {
    try {
        const response = await axios.get(`${PRODUCT_SERVICE_URL}/api/products`);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Product service unavailable' });
    }
});

// Proxy to User Service  
app.get('/api/users', async (req, res) => {
    try {
        const response = await axios.get(`${USER_SERVICE_URL}/api/users`);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'User service unavailable' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🌐 Frontend service running on port ${PORT}`);
});

const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Mock database
const products = [
    { 
        id: 1, 
        name: 'MacBook Pro M3', 
        price: 1999, 
        stock: 15,
        category: 'Laptops',
        description: 'Latest Apple MacBook Pro with M3 chip'
    },
    { 
        id: 2, 
        name: 'iPhone 15 Pro', 
        price: 999, 
        stock: 30,
        category: 'Smartphones', 
        description: 'Latest iPhone with titanium design'
    },
    { 
        id: 3, 
        name: 'AirPods Pro', 
        price: 249, 
        stock: 75,
        category: 'Audio',
        description: 'Wireless earbuds with active noise cancellation'
    },
    {
        id: 4,
        name: 'Dell XPS 13',
        price: 1299,
        stock: 20,
        category: 'Laptops',
        description: 'Premium ultrabook with InfinityEdge display'
    }
];

app.get('/health', (req, res) => {
    res.json({ 
        status: 'Product service is healthy', 
        timestamp: new Date().toISOString(),
        service: 'product-service',
        totalProducts: products.length
    });
});

app.get('/api/products', (req, res) => {
    console.log('📦 Fetching all products...');
    res.json({ 
        products, 
        service: 'product-service', 
        timestamp: new Date().toISOString(),
        total: products.length
    });
});

app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (product) {
        console.log(`📦 Fetching product ${req.params.id}`);
        res.json(product);
    } else {
        res.status(404).json({ error: 'Product not found' });
    }
});

app.get('/api/products/category/:category', (req, res) => {
    const categoryProducts = products.filter(p => 
        p.category.toLowerCase() === req.params.category.toLowerCase()
    );
    res.json({
        category: req.params.category,
        products: categoryProducts,
        count: categoryProducts.length
    });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`📦 Product service running on port ${PORT}`);
});

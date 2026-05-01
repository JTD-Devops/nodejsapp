const express = require('express');
const path = require('path');
const compression = require('compression');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(compression());
app.use(helmet({
    contentSecurityPolicy: false,
}));
app.use(express.static('public'));

// Serve index.html for all routes (SPA style)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Footwear Store running at http://localhost:${PORT}`);
    console.log(`📱 Ready for production!`);
});

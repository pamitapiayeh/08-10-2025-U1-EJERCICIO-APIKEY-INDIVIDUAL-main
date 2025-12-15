const express = require('express');
const UsersRoutes = require('./routers/users.routers'); 

const app = express();
app.use(express.json());

// INICIO API KEY
const VALID_API_KEY = 'api-key-12345';

const apiKeySecurity = (req, res, next) => {
    const providedApiKey = req.headers['x-api-key'];

    if (!providedApiKey) {
        return res.status(401).json({ message: 'Se requiere una API Key para el acceso.' });
    }
    if (providedApiKey !== VALID_API_KEY) {
        return res.status(403).json({ message: 'API Key inválida o incorrecta.' });
    }
    next();
};

app.use(apiKeySecurity);
// FIN API KEY

app.use('/api/users', UsersRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

module.exports=app;
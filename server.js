import "dotenv/config";
import http from 'http';
import app from './src/index.js';

const PORT = 3000;

server.listen(PORT, () => {
        console.log(`Servidor rodando em http://localhost:${PORT}`);
});
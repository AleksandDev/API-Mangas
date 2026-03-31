import "dotenv/config";
import app from './src/app.js';

const BASE_PORT = Number(process.env.PORT) || 3000;
let currentPort = BASE_PORT;
let server;

function startServer(port) {
        server = app.listen(port, () => {
                console.log(`Servidor rodando em http://localhost:${port}`);
        });

        server.on('error', handleServerError);
}

function handleServerError(error) {
        if (error.code === 'EADDRINUSE') {
                const nextPort = currentPort + 1;
                console.warn(`A porta ${currentPort} ja esta em uso. Tentando a porta ${nextPort}...`);
                currentPort = nextPort;
                startServer(currentPort);
                return;
        }

        throw error;
}

startServer(currentPort);
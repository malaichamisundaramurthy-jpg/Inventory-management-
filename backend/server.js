
require('dotenv').config();

const http = require('http');

const connectDB = require('./config/db');
const logger = require('./config/logger');
const { initializeSocket } = require('./config/socket');

const app = require('./app');

const server = http.createServer(app);

initializeSocket(server);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        server.listen(PORT, () => {
            console.log(`Inventory management running at http://localhost:${PORT}`);

            logger.info({
                message: 'Inventory Management server started',
                port: PORT
            });
        });
    } catch (error) {
        logger.error({
            message: 'Server startup failed',
            error: error.message
        });

        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();

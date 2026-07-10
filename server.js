require('dotenv').config();
const app = require('./src/app');
const connectToDB = require('./src/config/db');

const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || '0.0.0.0';

if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is required to start the server.');
    process.exit(1);
}

if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET is required to start the server.');
    process.exit(1);
}

process.on('unhandledRejection', (reason) => {
    console.error('Unhandled Promise Rejection:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    process.exit(1);
});

async function startServer() {
    try {
        await connectToDB();
        app.listen(PORT, HOST, () => {
            console.log(`Server is running on http://${HOST}:${PORT}`);
        });
    } catch (err) {
        process.exit(1);
    }
}

startServer();

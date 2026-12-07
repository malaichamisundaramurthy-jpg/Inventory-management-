const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const cookie = require('cookie');
const User = require('../models/User');
const logger = require('./logger');

let io;

const initializeSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: [
                'http://localhost:5173',
                'http://localhost:5174'
            ],
            credentials: true
        }
    });

    // Authenticate socket connection using JWT cookie
    io.use(async (socket, next) => {
        try {
            const cookies = cookie.parse(
                socket.handshake.headers.cookie || ''
            );

            const token = cookies.token;

            if (!token) {
                return next(new Error('Authentication required'));
            }

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            const user = await User.findById(decoded.id)
                .select('-password');

            if (!user) {
                return next(new Error('User not found'));
            }

            socket.user = user;
            next();

        } catch (error) {
            next(new Error('Invalid or expired token'));
        }
    });

    io.on('connection', (socket) => {
        socket.join('workspace');

        logger.info({
            message: 'User connected to workspace',
            userId: socket.user._id.toString()
        });

        console.log('Socket Connected:', socket.id);

        // Workspace notification chat
        socket.on('chat:send', (message) => {
            if (
                typeof message !== 'string' ||
                !message.trim() ||
                message.length > 1000
            ) {
                return;
            }

            const chatMessage = {
                sender: socket.user.name || socket.user.email || 'User',
                message: message.trim(),
                timestamp: new Date()
            };

            io.to('workspace').emit('chat:message', chatMessage);

            logger.info({
                message: 'Workspace chat message sent',
                userId: socket.user._id.toString()
            });
        });

        socket.on('disconnect', () => {
            logger.info({
                message: 'User disconnected from workspace',
                userId: socket.user._id.toString()
            });
        });
    });

    return io;
};

const getIO = () => {
    if (!io) {
        throw new Error('Socket.io is not initialized');
    }

    return io;
};

module.exports = { initializeSocket, getIO };
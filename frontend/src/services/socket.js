import { io } from 'socket.io-client';

const socket = io('http://localhost:5000', {
    autoConnect: false,
    withCredentials: true,
    transports: ['websocket', 'polling']
});

socket.on('connect', () => {
    console.log('Socket Connected:', socket.id);
});

socket.on('disconnect', (reason) => {
    console.log('Socket Disconnected:', reason);
});

socket.on('connect_error', (error) => {
    console.error('Socket Connection Error:', error.message);
});

export default socket;
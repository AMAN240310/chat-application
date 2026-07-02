// // 

// // // require('dotenv').config();
// // import dotenv from 'dotenv';
// // dotenv.config();
// require('dotenv').config();
// const{confiDotenv} = require('dotenv');

// const app = require('./src/app');
// const connectDB = require('./src/DB/db');
// // import app from './src/app.js';
// // import connectDB from './src/DB/db.js';

// connectDB();

// app.listen(4600, () => {
//     console.log('server running at http://localhost:4600');
// });



import { createServer } from 'node:http';
import express from 'express';
import { Server } from 'socket.io';



const app = express();

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: '*',
    },
});

const ROOM = 'group';

io.on('connection', (socket) => {
    console.log('a user connected', socket.id);

    socket.on('joinRoom', async (userName) => {
        console.log(`${userName} is joining the group.`);

        await socket.join(ROOM);

        // send to all
        // io.to(ROOM).emit('roomNotice', userName);

        // broadcast
        socket.to(ROOM).emit('roomNotice', userName);
    });

    socket.on('chatMessage', (msg) => {
        socket.to(ROOM).emit('chatMessage', msg);
    });

    socket.on('typing', (userName) => {
        socket.to(ROOM).emit('typing', userName);
    });

    socket.on('stopTyping', (userName) => {
        socket.to(ROOM).emit('stopTyping', userName);
    });
});

app.get('/', (req, res) => {
    res.send('<h1>Hello world</h1>');
});

server.listen(4600, () => {
    console.log('server running at http://localhost:4600');
});
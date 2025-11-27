import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
	cors: {
		origin: 'http://localhost:5173',
		methods: ['GET', 'POST'],
	},
});

io.on('connection', (socket) => {
	console.log('Nuevo usuario conectado:', socket.id);

	socket.on('mensaje', (msg) => {
		console.log('Mensaje recibido:', msg);
		io.emit('mensaje', msg); // reenvía a todos
	});

	socket.on('disconnect', () => {
		console.log('Usuario desconectado:', socket.id);
	});
});

httpServer.listen(3000, () => {
	console.log('Servidor socket IO escuchando en http://localhost:3000');
});

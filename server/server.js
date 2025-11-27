import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
	cors: {
		origin: ['http://localhost:5173', 'http://localhost:5174'],
		methods: ['GET', 'POST'],
	},
});

const usuarios = new Map(); // Almacena socket.id -> nombre de usuario

io.on('connection', (socket) => {
	console.log('Nuevo usuario conectado:', socket.id);

	socket.on('registrar-usuario', (nombreUsuario) => {
		usuarios.set(socket.id, nombreUsuario);
		console.log(`Usuario registrado: ${nombreUsuario} (${socket.id})`);

		// Notificar a todos que un nuevo usuario se unió
		io.emit('notificacion', `${nombreUsuario} se unió al chat`);
	});

	socket.on('mensaje', (data) => {
		console.log('Mensaje recibido:', data);
		io.emit('mensaje', data); // reenvía a todos con el nombre del usuario
	});

	socket.on('disconnect', () => {
		const nombreUsuario = usuarios.get(socket.id);
		if (nombreUsuario) {
			console.log('Usuario desconectado:', nombreUsuario);
			io.emit('notificacion', `${nombreUsuario} salió del chat`);
			usuarios.delete(socket.id);
		} else {
			console.log('Usuario desconectado:', socket.id);
		}
	});
});

httpServer.listen(3000, () => {
	console.log('Servidor socket IO escuchando en http://localhost:3000');
});

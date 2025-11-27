import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000');

function App() {
	const [mensaje, setMensaje] = useState('');
	const [mensajes, setMensajes] = useState([]);

	useEffect(() => {
		socket.on('mensaje', (msg) => {
			setMensajes((prev) => [...prev, msg]);
		});

		return () => {
			socket.off('mensaje');
		};
	}, []);

	const enviarMensaje = () => {
		if (!mensaje.trim()) return;
		socket.emit('mensaje', mensaje);
		setMensaje('');
	};

	return (
		<div style={{ padding: 20 }}>
			<h2>Chat en tiempo real 🗨️</h2>

			<div
				style={{
					border: '1px solid #ccc',
					padding: 10,
					height: 200,
					overflowY: 'auto',
					marginBottom: 10,
				}}
			>
				{mensajes.map((m, i) => (
					<div key={i}>{m}</div>
				))}
			</div>

			<input
				value={mensaje}
				onChange={(e) => setMensaje(e.target.value)}
				placeholder='Escribí algo...'
			/>
			<button onClick={enviarMensaje}>Enviar</button>
		</div>
	);
}

export default App;

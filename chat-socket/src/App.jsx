import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000');

function App() {
	const [mensaje, setMensaje] = useState('');
	const [mensajes, setMensajes] = useState([]);
	const [nombreUsuario, setNombreUsuario] = useState('');
	const [usuarioRegistrado, setUsuarioRegistrado] = useState(false);

	useEffect(() => {
		socket.on('mensaje', (data) => {
			setMensajes((prev) => [...prev, data]);
		});

		socket.on('notificacion', (msg) => {
			setMensajes((prev) => [...prev, { tipo: 'notificacion', texto: msg }]);
		});

		return () => {
			socket.off('mensaje');
			socket.off('notificacion');
		};
	}, []);

	const registrarUsuario = () => {
		if (!nombreUsuario.trim()) return;
		socket.emit('registrar-usuario', nombreUsuario);
		setUsuarioRegistrado(true);
	};

	const enviarMensaje = () => {
		if (!mensaje.trim()) return;
		socket.emit('mensaje', { usuario: nombreUsuario, texto: mensaje });
		setMensaje('');
	};

	if (!usuarioRegistrado) {
		return (
			<div style={{ padding: 20, maxWidth: 400, margin: '50px auto' }}>
				<h2>Ingresá tu nombre</h2>
				<input
					value={nombreUsuario}
					onChange={(e) => setNombreUsuario(e.target.value)}
					onKeyPress={(e) => e.key === 'Enter' && registrarUsuario()}
					placeholder='Tu nombre...'
					style={{ padding: 8, width: '70%', marginRight: 10 }}
				/>
				<button
					onClick={registrarUsuario}
					style={{ padding: 8 }}
				>
					Entrar
				</button>
			</div>
		);
	}

	return (
		<div style={{ padding: 20 }}>
			<h2>Chat en tiempo real 🗨️</h2>
			<p style={{ color: '#666', fontSize: 14 }}>
				Conectado como: <strong>{nombreUsuario}</strong>
			</p>

			<div
				style={{
					border: '1px solid #ccc',
					padding: 10,
					height: 300,
					overflowY: 'auto',
					marginBottom: 10,
					backgroundColor: '#f9f9f9',
				}}
			>
				{mensajes.map((m, i) => (
					<div
						key={i}
						style={{
							marginBottom: 8,
							padding: m.tipo === 'notificacion' ? 5 : 8,
							backgroundColor:
								m.tipo === 'notificacion' ? 'transparent' : '#fff',
							borderRadius: 4,
							fontStyle: m.tipo === 'notificacion' ? 'italic' : 'normal',
							color: m.tipo === 'notificacion' ? '#888' : '#000',
							textAlign: m.tipo === 'notificacion' ? 'center' : 'left',
						}}
					>
						{m.tipo === 'notificacion' ? (
							m.texto
						) : (
							<>
								<strong
									style={{
										color: m.usuario === nombreUsuario ? '#007bff' : '#28a745',
									}}
								>
									{m.usuario}:
								</strong>{' '}
								{m.texto}
							</>
						)}
					</div>
				))}
			</div>

			<input
				value={mensaje}
				onChange={(e) => setMensaje(e.target.value)}
				onKeyPress={(e) => e.key === 'Enter' && enviarMensaje()}
				placeholder='Escribí algo...'
				style={{ padding: 8, width: '70%', marginRight: 10 }}
			/>
			<button
				onClick={enviarMensaje}
				style={{ padding: 8 }}
			>
				Enviar
			</button>
		</div>
	);
}

export default App;

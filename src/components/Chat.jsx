import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:4000");

function Chat() {
  const [usuario, setUsuario] = useState("");
  const [equipo, setEquipo] = useState("Soporte Técnico");
  const [texto, setTexto] = useState("");
  const [mensajes, setMensajes] = useState([]);
  const [conectado, setConectado] = useState(false);

  useEffect(() => {
    socket.on("connect", () => {
      setConectado(true);
    });

    socket.on("disconnect", () => {
      setConectado(false);
    });

    socket.on("recibir-mensaje", (mensaje) => {
      setMensajes((prev) => [...prev, mensaje]);
    });

    socket.on("mensaje-sistema", (mensaje) => {
      setMensajes((prev) => [
        ...prev,
        {
          id: Date.now(),
          usuario: mensaje.usuario,
          equipo: "Sistema",
          texto: mensaje.texto,
          fecha: mensaje.fecha,
          sistema: true
        }
      ]);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("recibir-mensaje");
      socket.off("mensaje-sistema");
    };
  }, []);

  const enviarMensaje = (e) => {
    e.preventDefault();

    if (!usuario || !texto) return;

    socket.emit("enviar-mensaje", {
      usuario,
      equipo,
      texto
    });

    setTexto("");
  };

  return (
    <section className="chat-container">
      <div className="chat-header">
        <h2>Chat de Soporte Técnico</h2>

        <span className={conectado ? "online" : "offline"}>
          {conectado ? "Conectado" : "Desconectado"}
        </span>
      </div>

      <div className="chat-config">
        <input
          type="text"
          placeholder="Nombre"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        />

        <select
          value={equipo}
          onChange={(e) => setEquipo(e.target.value)}
        >
          <option>Soporte Técnico</option>
          <option>Redes</option>
          <option>Servidores</option>
        </select>
      </div>

      <div className="chat-messages">
        {mensajes.map((mensaje) => (
          <div
            key={mensaje.id}
            className={mensaje.sistema ? "msg system" : "msg"}
          >
            <strong>{mensaje.usuario}</strong>
            <small>{mensaje.fecha}</small>
            <p>{mensaje.texto}</p>
          </div>
        ))}
      </div>

      <form
        className="chat-form"
        onSubmit={enviarMensaje}
      >
        <input
          type="text"
          placeholder="Escribe un mensaje..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />

        <button type="submit">
          Enviar
        </button>
      </form>
    </section>
  );
}

export default Chat;
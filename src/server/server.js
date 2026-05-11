import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";

const app = express();

const server = http.createServer(app);

app.use(cors());
app.use(express.json());

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

io.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);

  socket.emit("mensaje-sistema", {
    usuario: "Servidor",
    texto: "Conectado correctamente",
    fecha: new Date().toLocaleTimeString()
  });

  socket.on("enviar-mensaje", (mensaje) => {
    io.emit("recibir-mensaje", {
      id: Date.now(),
      usuario: mensaje.usuario,
      equipo: mensaje.equipo,
      texto: mensaje.texto,
      fecha: new Date().toLocaleTimeString()
    });
  });

  socket.on("disconnect", () => {
    console.log("Cliente desconectado");
  });
});

server.listen(4000, "0.0.0.0", () => {
  console.log("Servidor activo en puerto 4000");
});
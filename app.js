// Cargar librerías
const express = require("express");
const http = require("http");
const socketio = require("socket.io");
const nunjucks = require("nunjucks");

// Inicializar servidor y conectarlo con socket.io
let app = express();
// Usamos módulo http de Node como nexo entre Express y socket.io
let server = http.createServer(app);
let io = socketio(server);

// Configurar plantillas y contenido estático
nunjucks.configure("views", {
  autoescape: true,
  express: app,
});
app.set("view engine", "njk");
app.use(express.static("./public"));

// Ruta a la página de inicio
app.get("/", (req, res) => {
  res.render("index");
});

server.listen(8080);

// Evento que se dispara cada vez que se conecta un cliente
io.on("connection", (socket) => {
  socket.emit("conectado");
  socket.on("enviar", (datos) => {
    io.emit("difundir", datos);
  });
});

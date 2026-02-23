let socket = io("http://localhost:8080");

socket.on("conectado", function () {
  alert("Conectado");
  // Mostramos también el formulario oculto del chat
  document.getElementById("formulario").style.display = "";
});

function enviar() {
  // Guardamos las referencias a los elementos HTML
  let inputNick = document.getElementById("nick");
  let inputTexto = document.getElementById("texto");
  
  // Obtenemos los valores
  let nick = inputNick.value;
  let texto = inputTexto.value;
  
  // Si ambos campos tienen texto, enviamos el mensaje
  if (texto != "" && nick != "") {
    socket.emit("enviar", { nick: nick, texto: texto });
    
    // Limpiamos el campo del mensaje para que quede listo para escribir de nuevo
    inputTexto.value = "";
    
    // Opcional: Si por alguna razón también quieres borrar el nick, 
    // quita las barras (//) de la siguiente línea:
    // inputNick.value = "";
    
    // Opcional: Devolver el foco al campo de texto automáticamente
    inputTexto.focus(); 
  }
}

socket.on("difundir", function (datos) {
  let chat = document.getElementById("chat");
  chat.innerHTML += "<p><em>" + datos.nick + "</em>: " + datos.texto + "</p>";
});

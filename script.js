const botao = document.getElementById("enviar");
const textarea = document.getElementById("igor");
const mostrarTexto = document.getElementById("mostrarTexto");

botao.addEventListener("click", () => {
  const texto = textarea.value.trim();
  if(texto === "") {
    mostrarTexto.textContent = "Você não digitou nada!";
  } else {
    mostrarTexto.textContent = texto;
    textarea.value = ""; // limpa o textarea após enviar
  }
});

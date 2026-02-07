function abrirLink(url) {
  document.getElementById("conteudo").src = url;
}

function mostrarFormulario() {
  const iframe = document.getElementById("conteudo");

  iframe.srcdoc = `
  <!DOCTYPE html>
  <html lang="pt-br">
  <head>
    <meta charset="UTF-8">
    <title>Fale Conosco</title>

    <style>
      body {
        margin: 0;
        background: black;
        color: gold;
        font-family: Arial;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
      }

      .form-box {
        border: 1px solid gold;
        padding: 30px;
        border-radius: 10px;
        text-align: center;
        width: 300px;
      }

      .form-box input {
        width: 100%;
        padding: 10px;
        margin-bottom: 15px;
        border-radius: 5px;
        border: none;
      }

      .form-box button {
        width: 100%;
        padding: 10px;
        background: gold;
        color: black;
        font-weight: bold;
        border: none;
        border-radius: 5px;
        cursor: pointer;
      }
    </style>
  </head>

  <body>
    <div class="form-box">
      <h3>Fale Conosco</h3>
      <input type="text" id="nome" placeholder="Nome">
      <input type="date" id="data">
      <button onclick="enviar()">Enviar</button>
    </div>

    <script>
      function enviar() {
        const nome = document.getElementById("nome").value;
        const data = document.getElementById("data").value;

        fetch("https://script.google.com/macros/s/AKfycbwBiIPxOaW7BuodJZm9aDmitR6TzkLDe4h--mkUsQPDKKW5J-RCPQvSDpLSsCVy1p8K/exec", {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ nome, data })
        });

        alert("Dados enviados com sucesso!");
        document.getElementById("nome").value = "";
        document.getElementById("data").value = "";
      }
    <\/script>
  </body>
  </html>
  `;
}


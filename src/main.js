import "./style.css";

const app = document.querySelector("#app");

app.innerHTML = `
  <div class="login-container">
    <h1>ConectaDoa</h1>
    <p class="subtitulo">Conectando pessoas, transformando vidas.</p>

    <form id="form-login">
      <label for="email">E-mail</label>
      <input type="email" id="email" placeholder="Digite seu e-mail" required />

      <label for="senha">Senha</label>
      <input type="password" id="senha" placeholder="Digite sua senha" required />

      <button type="submit" id="btn-login">Entrar</button>
      <p id="mensagem"></p>
    </form>

    <div id="area-usuario" hidden>
      <h2>Bem-vindo ao ConectaDoa!</h2>
      <p id="dados-usuario"></p>
      <button id="btn-sair">Sair</button>
    </div>

    <p class="rodape">Projeto ConectaDoa</p>
  </div>
`;

const formulario = document.querySelector("#form-login");
const mensagem = document.querySelector("#mensagem");
const botaoLogin = document.querySelector("#btn-login");
const areaUsuario = document.querySelector("#area-usuario");

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const email = document.querySelector("#email").value;
  const senha = document.querySelector("#senha").value;

  mensagem.textContent = "Verificando acesso...";
  botaoLogin.disabled = true;

  try {
    const resposta = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha }),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.erro || "Não foi possível realizar o login.");
    }

    localStorage.setItem("token", dados.token);

    formulario.hidden = true;
    areaUsuario.hidden = false;

    document.querySelector("#dados-usuario").textContent =
      `Olá, ${dados.usuario.nome}! Login realizado com sucesso.`;
  } catch (erro) {
    mensagem.textContent = erro.message;
  } finally {
    botaoLogin.disabled = false;
  }
});

document.querySelector("#btn-sair").addEventListener("click", () => {
  localStorage.removeItem("token");
  areaUsuario.hidden = true;
  formulario.hidden = false;
  formulario.reset();
  mensagem.textContent = "Você saiu do sistema.";
});

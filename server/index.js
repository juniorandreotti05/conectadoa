import "dotenv/config";
import express from "express";
import authRoutes from "./auth.js";
import autenticarToken from "./authMiddleware.js";

const app = express();

app.use(express.json());

// Rotas de autenticação
app.use("/api/auth", authRoutes);

// Rota protegida por JWT
app.get("/api/protegida", autenticarToken, (req, res) => {
  res.json({
    mensagem: "Acesso autorizado!",
    usuario: req.usuario,
  });
});

// Verificação da API
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "ConectaDoa",
    hora: new Date().toISOString(),
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});

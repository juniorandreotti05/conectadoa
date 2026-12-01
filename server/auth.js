import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "./db.js";

const router = express.Router();

// Rota de login
router.post("/login", async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({
        erro: "Informe o e-mail e a senha.",
      });
    }

    const [usuarios] = await db.query("SELECT * FROM usuario WHERE email = ? LIMIT 1", [email]);

    if (usuarios.length === 0) {
      return res.status(401).json({
        erro: "E-mail ou senha inválidos.",
      });
    }

    const usuario = usuarios[0];

    const senhaCorreta = await bcrypt.compare(senha, usuario.senha_hash);

    if (!senhaCorreta) {
      return res.status(401).json({
        erro: "E-mail ou senha inválidos.",
      });
    }

    const token = jwt.sign({ id: usuario.id_usuario }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "8h",
    });

    return res.json({
      mensagem: "Login realizado com sucesso!",
      token,
      usuario: {
        id: usuario.id_usuario,
        nome: usuario.nome,
        email: usuario.email,
      },
    });
  } catch (erro) {
    console.error("Erro no login:", erro);
    return res.status(500).json({
      erro: "Erro interno ao realizar login.",
    });
  }
});

export default router;

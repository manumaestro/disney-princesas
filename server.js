import express from "express";
import { princesas } from "./src/data/princesas.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ mensagem: "Bem-vindos(as) ao reino mágico das Princesas Disney! 👑✨"});
});

app.get("/princesas/:id", (req, res) => {
    const id = parseInt(req.params.id, 10);
    const princesa = princesas.find(p => p.id === id);

    if (!princesa) {
        return res.status(404).json({ erro: "Princesa não encontrada!"});
    }

    res.json(princesa);
});

app.get("/princesas/nome/:nome", (req, res) => {
    const nome = req.params.nome.toLowerCase();
    const resultado = princesas.filter(p => p.nome.toLowerCase().includes(nome));

    if (resultado.length === 0) {
        return res.status(404).json({ erro: "Nenhuma princesa encontrada com esse nome!"});
    }

    res.json(resultado);
});

app.get("/princesas/ativas/sim", (req, res) => {
    const ativas = princesas.filter(p => p.ativa);
    res.json(ativas);
});

app.use((req, res) => {
    res.status(404).json({ erro: "Rota não encontrada!"});
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
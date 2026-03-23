const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

const coisaRoutes = require("./routes/coisaRoutes");
app.use("/coisas", coisaRoutes);

app.get("/", (req, res) => {
  res.json({
    mensagem: "API de coisas com SQLite",
    rotas_disponiveis: ["GET /coisas", "GET /coisas/:id", "POST /coisas"]
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em: http://localhost:${PORT}`);
});
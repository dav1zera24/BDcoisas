const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Define o caminho para o arquivo do banco de dados
const dbPath = path.resolve(__dirname, "coisa.db");

const db = new sqlite3.Database(dbPath, (erro) => {
  if (erro) {
    console.log("Erro ao conectar no SQLite: ", erro.message);
  } else {
    console.log("Banco de Dados: Conectado com sucesso.");
  }
});

module.exports = db;
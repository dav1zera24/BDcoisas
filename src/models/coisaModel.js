const db = require("../config/config");

function listarTodos() {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM coisa";
    db.all(sql, [], (erro, linhas) => {
      if (erro) reject(erro);
      else resolve(linhas);
    });
  });
}

function buscarPorId(id) {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM coisa WHERE id = ?";
    db.get(sql, [id], (erro, linha) => {
      if (erro) reject(erro);
      else resolve(linha);
    });
  });
}

function criar(dados) {
  return new Promise((resolve, reject) => {
    const { nomec, tipoc, valor, dtcoisa, qtdc } = dados;
    const sql = `INSERT INTO coisa (nomec, tipoc, valor, dtcoisa, qtdc) VALUES (?, ?, ?, ?, ?)`;

    db.run(sql, [nomec, tipoc, valor, dtcoisa, qtdc], function (erro) {
      if (erro) reject(erro);
      else resolve({ id: this.lastID, ...dados });
    });
  });
}

function atualizar(id, dados) {
  return new Promise((resolve, reject) => {
    const { nomec, tipoc, valor, dtcoisa, qtdc } = dados;
    const sql = `UPDATE coisa SET nomec = ?, tipoc = ?, valor = ?, dtcoisa = ?, qtdc = ? WHERE id = ?`;

    db.run(sql, [nomec, tipoc, valor, dtcoisa, qtdc, id], function (erro) {
      if (erro) reject(erro);
      else if (this.changes === 0) resolve(null);
      else resolve({ id, ...dados });
    });
  });
}

function deletar(id) {
  return new Promise((resolve, reject) => {
    const sql = "DELETE FROM coisa WHERE id = ?";
    db.run(sql, [id], function (erro) {
      if (erro) reject(erro);
      else resolve(this.changes > 0);
    });
  });
}

function buscarPorCategoria(categoria) {
  return new Promise((resolve, reject) => {
    // Corrigido: usando a coluna 'tipoc' que existe no seu SQL
    const sql = "SELECT * FROM coisa WHERE tipoc LIKE ?";
    db.all(sql, [`%${categoria}%`], (erro, linhas) => {
      if (erro) reject(erro);
      else resolve(linhas);
    });
  });
}

module.exports = { listarTodos, buscarPorId, criar, atualizar, deletar, buscarPorCategoria };
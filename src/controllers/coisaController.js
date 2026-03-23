const coisaModel = require("../models/coisaModel");

async function listarTodos(req, res) {
  try {
    const coisas = await coisaModel.listarTodos();
    res.status(200).json(coisas);
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao listar", erro: erro.message });
  }
}

async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ mensagem: "ID inválido" });

    const coisa = await coisaModel.buscarPorId(id);
    if (coisa) res.status(200).json(coisa);
    else res.status(404).json({ mensagem: "Não encontrado" });
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao buscar", erro: erro.message });
  }
}

async function criar(req, res) {
  try {
    const { nomec, tipoc, valor, dtcoisa, qtdc } = req.body;
    if (!nomec || !tipoc || !valor || !dtcoisa || !qtdc) {
      return res.status(400).json({ mensagem: "Campos obrigatórios faltando" });
    }
    const novacoisa = await coisaModel.criar({ nomec, tipoc, valor, dtcoisa, qtdc });
    res.status(201).json(novacoisa);
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao criar", erro: erro.message });
  }
}

async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const coisaAtualizada = await coisaModel.atualizar(id, req.body);
    if (coisaAtualizada) res.status(200).json(coisaAtualizada);
    else res.status(404).json({ mensagem: "Não encontrado" });
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao atualizar", erro: erro.message });
  }
}

async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const deletado = await coisaModel.deletar(id);
    if (deletado) res.status(200).json({ mensagem: "Removido com sucesso" });
    else res.status(404).json({ mensagem: "Não encontrado" });
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao deletar", erro: erro.message });
  }
}

async function buscarPorCategoria(req, res) {
  try {
    const { categoria } = req.params;
    const coisas = await coisaModel.buscarPorCategoria(categoria);
    res.status(200).json(coisas);
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao buscar categoria", erro: erro.message });
  }
}

module.exports = { listarTodos, buscarPorId, criar, atualizar, deletar, buscarPorCategoria };
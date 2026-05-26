const Product = require('../models/productModel');

exports.listar = (req, res) => {
    res.render('produtos', { produtos: Product.listar() });
};

exports.formNovo = (req, res) => {
    res.render('criarProduto');
};

exports.criar = (req, res) => {
    Product.criar(req.body);
    res.redirect('/produtos');
};

exports.formEditar = (req, res) => {
    const produto = Product.buscarPorId(req.params.id);
    res.render('editarProduto', { produto });
};

exports.editar = (req, res) => {
    Product.atualizar(req.params.id, req.body);
    res.redirect('/produtos');
};

exports.excluir = (req, res) => {
    Product.excluir(req.params.id);
    res.redirect('/produtos');
};

/*
EXPLICAÇÃO:

Este arquivo é o Controller dos produtos.

- Ele recebe as requisições das rotas e usa o Model para manipular os dados.

FUNÇÕES:

• listar:
  Busca todos os produtos e envia para a view.

• formNovo:
  Renderiza o formulário de criação de produto.

• criar:
  Recebe os dados do formulário e adiciona um novo produto.

• formEditar:
  Busca um produto pelo ID e envia para o formulário de edição.

• editar:
  Atualiza os dados de um produto existente.

• excluir:
  Remove um produto pelo ID.

O controller faz a ligação entre as rotas (entrada) e o model (dados),
seguindo o padrão MVC.
*/
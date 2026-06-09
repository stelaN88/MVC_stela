const Product = require('../models/productModel');

/**
 * Lista todos os produtos e renderiza a página de produtos.
 * @param {Object} req - Objeto de requisição do Express
 * @param {Object} res - Objeto de resposta do Express
 * @returns {void}
 */
exports.listar = (req, res) => {
    res.render('produtos', { produtos: Product.listar() });
};

/**
 * Renderiza o formulário de criação de um novo produto.
 * @param {Object} req - Objeto de requisição do Express
 * @param {Object} res - Objeto de resposta do Express
 * @returns {void}
 */
exports.formNovo = (req, res) => {
    res.render('criarProduto');
};

/**
 * Cria um novo produto com os dados recebidos do formulário.
 * Após a criação, redireciona para a listagem de produtos.
 * @param {Object} req - Objeto de requisição do Express
 * @param {Object} req.body - Dados do produto enviados pelo formulário
 * @param {Object} res - Objeto de resposta do Express
 * @returns {void}
 */
exports.criar = (req, res) => {
    Product.criar(req.body);
    res.redirect('/produtos');
};

/**
 * Busca um produto pelo ID e renderiza o formulário de edição.
 * @param {Object} req - Objeto de requisição do Express
 * @param {string} req.params.id - ID do produto a ser editado
 * @param {Object} res - Objeto de resposta do Express
 * @returns {void}
 */
exports.formEditar = (req, res) => {
    const produto = Product.buscarPorId(req.params.id);
    res.render('editarProduto', { produto });
};

/**
 * Atualiza os dados de um produto existente.
 * Após a atualização, redireciona para a listagem de produtos.
 * @param {Object} req - Objeto de requisição do Express
 * @param {string} req.params.id - ID do produto a ser atualizado
 * @param {Object} req.body - Novos dados do produto enviados pelo formulário
 * @param {Object} res - Objeto de resposta do Express
 * @returns {void}
 */
exports.editar = (req, res) => {
    Product.atualizar(req.params.id, req.body);
    res.redirect('/produtos');
};

/**
 * Exclui um produto pelo ID.
 * Após a exclusão, redireciona para a listagem de produtos.
 * @param {Object} req - Objeto de requisição do Express
 * @param {string} req.params.id - ID do produto a ser excluído
 * @param {Object} res - Objeto de resposta do Express
 * @returns {void}
 */
exports.excluir = (req, res) => {
    Product.excluir(req.params.id);
    res.redirect('/produtos');
};
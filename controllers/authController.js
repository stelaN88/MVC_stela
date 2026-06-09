const usuarios = require('../models/userModel');

/**
 * Renderiza a página de login.
 * @param {Object} req - Objeto de requisição do Express
 * @param {Object} res - Objeto de resposta do Express
 * @returns {void}
 */
exports.loginPage = (req, res) => {
    res.render('login');
};

/**
 * Realiza a autenticação do usuário.
 * Verifica se o e-mail e senha correspondem a um usuário cadastrado.
 * Em caso de sucesso, salva o usuário na sessão e redireciona para a home.
 * Em caso de falha, retorna uma mensagem de erro.
 * @param {Object} req - Objeto de requisição do Express
 * @param {Object} req.body.email - E-mail informado no formulário
 * @param {Object} req.body.senha - Senha informada no formulário
 * @param {Object} res - Objeto de resposta do Express
 * @returns {void}
 */
exports.login = (req, res) => {
    const { email, senha } = req.body;

    const usuario = usuarios.find(
        u => u.email === email && u.senha === senha
    );

    if (usuario) {
        req.session.usuario = usuario;
        res.redirect('/');
    } else {
        res.send('Login inválido');
    }
};

/**
 * Realiza o logout do usuário.
 * Destrói a sessão ativa e redireciona para a página de login.
 * @param {Object} req - Objeto de requisição do Express
 * @param {Object} res - Objeto de resposta do Express
 * @returns {void}
 */
exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect('/login');
};
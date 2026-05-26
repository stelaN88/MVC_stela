const usuarios = require('../models/userModel');

exports.loginPage = (req, res) => {
    res.render('login');
};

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

exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect('/login');
};
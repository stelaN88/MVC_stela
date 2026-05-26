const express = require('express');
const router = express.Router();

const productController = require('../controllers/productController');
const authController = require('../controllers/authController');

const auth = require('../middlewares/auth');


router.get('/login',authController.loginPage);

router.post('/login', authController.login);

router.get('/logout', authController.logout);

router.get('/', auth, (req, res) => res.render('home'));

router.get('/sobre', auth, (req, res) => res.render('sobre'));

router.get('/contato', auth, (req, res) => res.render('contato'));

router.get('/produtos', auth, productController.listar);

router.get('/produtos/novo', auth, productController.formNovo);

router.post('/produtos', auth, productController.criar);

router.get('/produtos/editar/:id', auth, productController.formEditar);

router.post('/produtos/editar/:id', auth, productController.editar);

router.get('/produtos/excluir/:id', auth, productController.excluir);


module.exports = router;
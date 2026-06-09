/**
 * Lista de usuários cadastrados no sistema.
 * Utilizada para autenticação na aplicação.
 * @type {Array<Object>}
 * @property {string} email - E-mail do usuário
 * @property {string} senha - Senha do usuário
 */
const usuarios = [
    {
        email: 'admin@gmail.com',
        senha: '123'
    },
    {
        email: 'candido@gmail.com',
        senha: '456'
    }
];

module.exports = usuarios;
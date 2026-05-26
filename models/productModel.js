let produtos = [];

module.exports = {
    listar: () => produtos,

    criar: (produto) => {
        produto.id = Date.now().toString();
        produtos.push(produto);
    },

    buscarPorId: (id) => produtos.find(p => p.id === id),

    atualizar: (id, novoProduto) => {
        const index = produtos.findIndex(p => p.id === id);
        if (index !== -1) {
            produtos[index] = { id, ...novoProduto };
        }
    },

    excluir: (id) => {
        produtos = produtos.filter(p => p.id !== id);
    }
};

/*Este arquivo representa o "Model" da aplicação no padrão MVC.
Ele é responsável por armazenar e manipular os dados dos produtos.

- A variável "produtos" é um array em memória que funciona como um banco de dados simples.
  Os dados não são permanentes e são apagados quando o servidor reinicia.

- module.exports exporta um conjunto de funções que permitem realizar operações CRUD:

  • listar():
    Retorna todos os produtos cadastrados no array.

  • criar(produto):
    Adiciona um novo produto ao array.
    Um ID único é gerado automaticamente usando a data atual.

  • buscarPorId(id):
    Procura e retorna um produto específico com base no ID.

  • atualizar(id, novoProduto):
    Encontra um produto pelo ID e substitui seus dados pelos novos valores informados.

  • excluir(id):
    Remove um produto do array com base no ID.

Essas funções são utilizadas pelo Controller para controlar o fluxo da aplicação,
mantendo a separação de responsabilidades do padrão MVC.
*/
/**
 * Lista em memória que armazena os produtos cadastrados.
 * @type {Array<Object>}
 */
let produtos = [];

module.exports = {
    /**
     * Retorna todos os produtos cadastrados.
     * @returns {Array<Object>} Lista de produtos
     */
    listar: () => produtos,

    /**
     * Cria um novo produto e adiciona à lista.
     * O ID é gerado automaticamente com base no timestamp atual.
     * @param {Object} produto - Dados do produto a ser criado
     * @returns {void}
     */
    criar: (produto) => {
        produto.id = Date.now().toString();
        produtos.push(produto);
    },

    /**
     * Busca um produto pelo ID.
     * @param {string} id - ID do produto
     * @returns {Object|undefined} Produto encontrado ou undefined se não existir
     */
    buscarPorId: (id) => produtos.find(p => p.id === id),

    /**
     * Atualiza os dados de um produto existente.
     * Se o produto não for encontrado, nenhuma alteração é feita.
     * @param {string} id - ID do produto a ser atualizado
     * @param {Object} novoProduto - Novos dados do produto
     * @returns {void}
     */
    atualizar: (id, novoProduto) => {
        const index = produtos.findIndex(p => p.id === id);
        if (index !== -1) {
            produtos[index] = { id, ...novoProduto };
        }
    },

    /**
     * Remove um produto da lista pelo ID.
     * @param {string} id - ID do produto a ser excluído
     * @returns {void}
     */
    excluir: (id) => {
        produtos = produtos.filter(p => p.id !== id);
    }
};
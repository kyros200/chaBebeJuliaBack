const K = require("../database/KnexConnection");

const search = async ({search}) => {
  const itens = await K('item')

  const pedidos = await K('pedido')

  return {itens: itens, pedidos: pedidos};
}

const criarPedido = async (payload) => {
  await K('pedido')
  .insert(payload);

  return {message: "inserido com sucesso!"};
}

module.exports = { search, criarPedido };

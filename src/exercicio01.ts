//1

interface Categoria {
  id: number;
  nome: string;
};

//2
interface Produto {
  id: number;
  nome: string;
  preco: number;
  quantidade: number;
  idCategoria: number;
};

//3
let produtos: Produto[] = [
  {
    id: 1,
    nome: "Teclado Gamer",
    preco: 250.00,
    quantidade: 10,
    idCategoria: 1
  },
  {
    id: 2,
    nome: "Mouse Gamer",
    preco: 150.00,
    quantidade: 15,
    idCategoria: 1
  },
  {
    id: 3,
    nome: "Monitor 32 polegadas",
    preco: 500.00,
    quantidade: 5,
    idCategoria: 2
  }
];

//4

function calcularValorTotalEstoque(lista: Produto[]): number {
  return lista.reduce((acumulador, produto) => {
    return acumulador + (produto.preco * produto.quantidade);
  }, 0);
}
const valorTotal = calcularValorTotalEstoque(produtos);
console.log(`Valor total em estoque: R$ ${valorTotal.toFixed(2)}`);

export {produtos, Produto}
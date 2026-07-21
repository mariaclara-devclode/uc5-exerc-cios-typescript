
import { Produto } from "./exercicio01";

 function consultarProdutoBanco(id: number, lista: Produto[]): Promise<Produto> {
  return new Promise((resolve, reject) => {
    // Simula a latência de 1 segundo (1000ms)
    setTimeout(() => {
      const produtoEncontrado = lista.find((p) => p.id === id);

      if (produtoEncontrado) {
     
        resolve(produtoEncontrado);
      } else {
       
        reject(`Produto com ID ${id} não encontrado no banco de dados.`);
      }
    }, 1000);
  });
}


const listaProdutos: Produto[] = [
  { id: 1, nome: "Teclado Mecânico", preco: 250, quantidade: 10, idCategoria: 1 },
  { id: 2, nome: "Mouse Gamer", preco: 120, quantidade: 15, idCategoria: 1 },
  { id: 3, nome: "Monitor 144Hz", preco: 1200, quantidade: 5, idCategoria: 2 }
];

async function executarTestes() {
  console.log("Iniciando consultas ao banco de dados...\n");

  
  try {
    const produto = await consultarProdutoBanco(2, listaProdutos);
    console.log("SUCESSO - Produto encontrado:");
    console.log(produto);
  } catch (erro) {
    console.error("ERRO:", erro);
  }


  try {
    const produto = await consultarProdutoBanco(99, listaProdutos);
    console.log("SUCESSO - Produto encontrado:");
    console.log(produto);
  } catch (erro) {
    console.error("\nFALHA DETECTADA - Erro capturado no catch:");
    console.error(erro);
  }
}


executarTestes();
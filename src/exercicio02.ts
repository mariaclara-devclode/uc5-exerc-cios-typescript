import { Produto } from "./exercicio01";

export function searchProductsByText(list: Produto[], searchTerm: string): Produto[] {
  
  if (!searchTerm.trim()) {
    return list;
  }


  const produtosFiltrados = list.filter((produto) =>
    produto.nome.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return produtosFiltrados;
}

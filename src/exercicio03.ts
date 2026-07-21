
export interface ProdutoCadastro {
  nome: string;
  preco: number;
  quantidade: number;
  idCategoria: number;
}

export interface ErrosProduto {
  nome?: string;
  preco?: string;
  quantidade?: string;
}

export interface ResultadoValidacao {
  valido: boolean;
  erros: ErrosProduto;
}


export function validarCadastroProduto(dados: ProdutoCadastro): ResultadoValidacao {
  const erros: ErrosProduto = {};

  
  if (!dados.nome || !dados.nome.trim()) {
    erros.nome = "O nome é obrigatório e não pode estar vazio.";
  } else if (dados.nome.trim().length < 3) {
    erros.nome = "O nome deve ter no mínimo 3 caracteres.";
  }


  if (dados.preco === undefined || dados.preco <= 0) {
    erros.preco = "O preço deve ser estritamente maior que zero.";
  }


  if (dados.quantidade === undefined || dados.quantidade < 0) {
    erros.quantidade = "A quantidade não pode ser negativa.";
  }

  
  const valido = Object.keys(erros).length === 0;

  return {
    valido,
    erros
  };
}


const produtoValido: ProdutoCadastro = {
  nome: "Teclado Mecânico",
  preco: 250.00,
  quantidade: 10,
  idCategoria: 1
};

const resultadoValido = validarCadastroProduto(produtoValido);
console.log("--- TESTE 1: PRODUTO VÁLIDO ---");
console.log("É válido?", resultadoValido.valido); 
console.log("Erros:", resultadoValido.erros);   


const produtoInvalido: ProdutoCadastro = {
  nome: " AB ",  
  preco: -5.00,  
  quantidade: -1,
  idCategoria: 1
};

const resultadoInvalido = validarCadastroProduto(produtoInvalido);
console.log("\n--- TESTE 2: PRODUTO INVÁLIDO ---");
console.log("É válido?", resultadoInvalido.valido); 
console.log("Erros detalhados:", resultadoInvalido.erros);
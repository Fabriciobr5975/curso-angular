//tipos primitivos: boolean, number, string
let ligado: boolean = false;
let nome: string = "Fabrício";
let idade: number = 21;
let altura: number = 1.74;

// tipos especiais null, undefined
let nulo: null = null;
let indefinido: undefined = undefined;

//tipos abrangentes: any, void
let retorno: void;
let retornoView: any = false;

//objeto - sem previsibilidade
let produto: object = {
    name: "Fabrício",
    cidade: "Osaco",
    idade: 21,
};

//objeto tipado - com previsibilidade
type ProdutoLoja = {
    nome: string;
    preco: number;
    unidades: number;
};

let meuProduto: ProdutoLoja = {
    nome: "Tênis",
    preco: 89.99,
    unidades: 5,
};

/**
 * arrays
 */

let dados: string[] = ["valor1", "valor2", "valor3"];
let dados2: Array<string> = ["valor1", "valor2", "valor3"];

let infos: (string | number)[] = [0, "Teste"];

/**
 * Tuplas
 */
let boleto: [string, number, number] = ["Conta", 100, 1];

/**
 * arrays métodos (são os mesmos do Javascript)
 */
dados.pop();

/**
 * Datas
 */
let aniversario: Date = new Date("2026-12-31 15:56");
console.log(aniversario.toString());
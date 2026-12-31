type Heroi = {
    name: string;
    vulgo: string;
}

function printarObjetos(pessoa: Heroi) {
    console.log(pessoa);
}

// Apenas um teste
printarObjetos({
    name: "Teste",
    vulgo: "Testando"
})
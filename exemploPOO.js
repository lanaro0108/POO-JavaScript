// Estudos de POO em JavaScript
// Diferença entre Procedural e POO

// Declaração de uma variavel em PRocedural

let produto1 = {
    nome: "Notebook",
    preco: 2500,
    marca: "Dell",
    disponivel: true,
    desconto: function(){
        return this.preco * 0.1; // Desconto de 10% 
    }
}//coleção

let produto2 = {
    nome: "WebCam",
    preco: 550,
    marca: "Logitech",
    disponivel: false,
    desconto: function(){
        return this.preco * 0.2; // Desconto de 20% quando solicitado
    }
}

// Impimindo infos dos produtos
console.log(`Produto: ${produto1.nome}, Preço: ${produto1.preco}, Marca: ${produto1.marca}, Disponível: ${produto1.disponivel ? "Sim" : "Não" } Desconto: ${produto1.disponivel ? produto1.desconto() : "" }}`);

class Produto {
    // Atributos
    nome;
    preco;
    marca;
    disponivel;

    // Métodos
    // Construtor
    constructor(nome, preco, marca, disponibilidade){
        this.nome = nome;
        this.preco = preco;
        this.marca = marca;
        this.disponivel = disponibilidade;
    }

    desconto(){
        return this.preco * 0.1; // 10% de desconto
    }

    toString(){
        return `Produto: ${this.nome}, Preço: ${this.preco}, Marca: ${this.marca}, Disponível: ${this.disponivel ? "Sim" : "Não"}, Desconto: ${this.disponivel ? this.desconto() : ""}`;
    }
}

// Declara os produtos
let p1 = new Produto("Microfone", 600, "Elgin", true);
let p2 = new Produto("Teclado", 300, "Redragon", false);

console.log(p1.toString());
console.log(p2.toString());
//Estudos Avançados de POO em Javascript

//criação de  ua Classe

class Pessoa{
    //atributos privados (encapsulamento)
    #nome; //atributo privado
    #idade //atributo privado
    #cpf; //atributo privado

    //construtor
    constructor(nome, idade, cpf){
        this.#nome = nome;
        this.#idade = idade;
        this.#cpf = cpf;
    }

    //getters and setters
    get getNome(){
        return this.nome;
    }

    get getIdade(){
        return this.#idade
    }

    get getCpf(){
        return this.#cpf;
    }
    set setNome(nome){ // Alterar o valor do nome
        this.#nome = nome;
    }

    set setIdade(idade){ // Alterar o valor da Idade
        this.#idade = idade;
    }

    //método de Acesso
    exibirInfo(){
        console.log(
            `Nome: ${this.#nome}, Idade: ${this.#idade}, CPF: ${this.#cpf}`
        );
    }
}

// Instanciar Objetos de Pessoas 
let pessoa1 = new Pessoa("João", 25, "123.456.789-00");
let pessoa2 = new Pessoa("Maria", 30, "987.654.321-00");

pessoa1.exibirInfo();
pessoa2.exibirInfo();

// Alterar a idade da pessoa1

pessoa1.setIdade(26);
pessoa1.exibirInfo();

// Herança em POO (extends)

class Funcionario extends Pessoa{
    
    // Atributos
    #salario;
    #cargo;

    // Construtor
    constructor(nome, idade, cpf, salario, cargo) {
        super(nome, idade, cpf); // Chama o construtor da classe pai
        this.#salario = salario;
        this.#cargo = cargo;
    }

    // Getters e Setters para os novos atributos
    get getSalario() {
        return this.#salario;
    }

    get getCargo() {
        return this.#cargo;
    }

    set setSalario(salario) {
        this.#salario = salario;
    }

    set setCargo(cargo) {
        this.#cargo = cargo;
    }

    // Método para exibir informações do funcionário
    exibirInfo() {
        super.exibirInfo(); // Chama o método da classe pai
        console.log(`Salário: ${this.#salario}, Cargo: ${this.#cargo}`);
    }
}

let funcionario1 = new Funcionario("Pedro", 27, "321.654.987-00", "Motorista", 3000);
funcionario1.exibirInfo();
funcionario1.setSalario(3500);
funcionario1.exibirInfo();
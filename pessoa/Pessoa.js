/* 
    Declarando a classe Pessoa, conceito Abstração:
    Permite com que usemos conceitos da vida no código
*/

// Usamo o prefixo export quando queremos que a classe esteja disponivel para ser usada em outro arquivo
export class Pessoa {

    /* 
        Metodo construtor é responsavél por inicializar os atributos da classe assim que 
        um objeto é instanciado, ou seja, ao declarar pessoa = new Pessoa() o construtor será 
        automaticamente chamado
     */
    constructor(nome, idade, altura, peso) {
        this.nome = nome;
        this.idade = idade;
        this.altura = altura;
        this.peso = peso;
    }

    /*
        Ao declarar um metodo dentro de uma classe não se usa o prefixo function.
        o trecho this.nome, this faz referencia a uma propriedade do proprio objeto, nesse caso nome
        entao se eu tenho um objeto pessoa = new Pessoa('Pedro'), this.nome será igual a 'Pedro'
    */
    saudacoes() {
        document.getElementById('Texto').value = `Seja bem vindo(a) ${this.nome}`
    }
}


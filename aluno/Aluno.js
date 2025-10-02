import { Pessoa } from '../pessoa/Pessoa.js';

// Herança: Aluno herda as características de Pessoa
export class Aluno extends Pessoa {
    constructor(nome, idade, altura, peso, matricula) {
        super(nome, idade, altura, peso); // Super atribuira as propriedades que vierem da classe mãe
        this.matricula = matricula; // propriedade da propria classe, alem das que foram herdadas
    }

    mostrarMatricula() {
        alert(`Matrícula do aluno: ${this.matricula} Idade do aluno ${this.idade}`);
    }
}

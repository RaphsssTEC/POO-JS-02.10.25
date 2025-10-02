import { Pessoa } from '../pessoa/Pessoa.js';

// Encapsulamento: protege ou restringi o acesso as propriedades e metodos de determinada classe
// Exemplo  om "_", por não haver private realmente em JS puro
export class PessoaEncapsulada {
    constructor(nome, idade) {
        let _nome = nome; // variável privada via closure
        let _idade = idade;

        /*  
            Getters e Setters, determinam a lógica por tras das ações de Ler e Escrever uma variavel (get e set)
            get determina a logica para Ler
            set determina uma logica para escrever (atribuir valor)
        */
        this.getNome = () => _nome;
        this.setNome = novoNome => { _nome = novoNome; };

        this.getIdade = () => _idade;
        this.setIdade = novaIdade => { _idade = novaIdade; };
    }
}

// Com esse encapsulamento, as propriedades so ficam disponiveis atraves dos metodos criados
const p = new PessoaEncapsulada('Ana', 16);
console.log(p.getNome()); // Ana
p.setNome('Carlos ');
console.log(p.getNome()); // Carla

// Abstração: Simplificação de um objeto/conceito do mundo real para o código
import { Pessoa } from '../pessoa/Pessoa.js';

// Aqui abstraímos apenas os aspectos essenciais de uma pessoa para a classe Pessoa
const pedro = new Pessoa('Pedro', 15, 1.75, 65);
// Apenas nome, idade, altura e peso são necessários para criar uma Pessoa nesse contexto

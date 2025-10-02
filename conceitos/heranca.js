// Herança: Aluno herda tudo que Pessoa faz
import { Aluno } from '../aluno/Aluno.js';

const aluno1 = new Aluno('Lucas', 17, 1.80, 70, '2025001');
aluno1.saudacoes(); // Método herdado de Pessoa
aluno1.mostrarMatricula(); // Método próprio de Aluno

// Arrays em Node.js
//Aula 01
//Criando o array frutas
let frutas = ['Maçã', 'Banana', 'Laranja'];
console.log(frutas);

//Mostrando o tamanho do meu array criado
console.log('O tamanho do meu array é:', frutas.length);

//Exibindo o elemento da posição 0
console.log(frutas[3]);

//Inserindo um novo elemento com push
console.log(frutas.push('Uva'));
console.log(frutas);
console.log('O novo tamanho do array é:', frutas.length);

//Interando sobre o array frutas com FOR
for (let i = 0; i < frutas.length; i++) {
  console.log('Na posição ' + i + ' temos a fruta: ' + frutas[i]);
}

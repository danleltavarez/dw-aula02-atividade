// atividade-aula02.js
// Demonstração dos principais conceitos da Aula 02
// Execute com: node atividade-aula02.js

// ============================================================
console.log("\n== 1) Tipos primitivos + typeof ==");
// ============================================================

const texto      = "Olá, mundo";       // string
const numero     = 42;                  // number
const booleano   = true;               // boolean
let indefinido;                         // undefined (sem atribuição)
const nulo       = null;               // null
const grandeNum  = 9007199254740991n;  // bigint
const simbolo    = Symbol("unico");    // symbol

console.log(typeof texto);      // "string"
console.log(typeof numero);     // "number"
console.log(typeof booleano);   // "boolean"
console.log(typeof indefinido); // "undefined"
console.log(typeof nulo);       // "object"  ← bug histórico do JS: null retorna "object"
console.log(typeof grandeNum);  // "bigint"
console.log(typeof simbolo);    // "symbol"

// ============================================================
console.log("\n== 2) BigInt e Symbol ==");
// ============================================================

const bigIntA = 99999999999999999999999n;
console.log(bigIntA);          // 99999999999999999999999n
console.log(typeof bigIntA);   // "bigint"

const sym1 = Symbol("id");
const sym2 = Symbol("id");
console.log(sym1 === sym2);    // false  ← Symbols sempre são únicos
console.log(typeof sym1);      // "symbol"

// ============================================================
console.log("\n== 3) Operadores: matemáticos, lógicos e comparação ==");
// ============================================================

console.log(10 % 3);           // 1   (resto da divisão)
console.log(2 ** 8);           // 256 (exponenciação)

console.log(true && false);    // false (AND)
console.log(false || true);    // true  (OR)

console.log(5 > 3);            // true
console.log("5" == 5);         // true  (== converte tipo antes de comparar)
console.log("5" === 5);        // false (=== compara valor E tipo)

// ============================================================
console.log("\n== 4) Concatenação e conversão dinâmica ==");
// ============================================================

console.log(2 + "2");          // "22"  — number + string = concatenação
console.log(2 + (+"2"));       // 4     — +"2" converte string para number

const nome = "Turma";
console.log("Olá, " + nome + "!"); // "Olá, Turma!"

// ============================================================
console.log("\n== 5) Escopo léxico e blocos {} ==");
// ============================================================

{
  const dentroDoBloco = "só existe aqui";
  console.log(dentroDoBloco);  // "só existe aqui"
}
// dentroDoBloco não existe aqui fora

const foraDoBloco = "visível em qualquer bloco abaixo";
{
  console.log(foraDoBloco);    // "visível em qualquer bloco abaixo"
}

if (true) {
  var vazamento = "eu escapei do if!";
  let preso     = "eu fico no if";
}
console.log(vazamento);        // "eu escapei do if!"  — var vaza do bloco
// preso causaria ReferenceError aqui

// ============================================================
console.log("\n== 6) Shadowing com const ==");
// ============================================================

const bloco = "valor externo";

if (true) {
  console.log(bloco);           // "valor externo"
  {
    const bloco = "valor interno (shadow)";
    console.log(bloco);         // "valor interno (shadow)"
  }
  console.log(bloco);           // "valor externo"  — const de fora NÃO foi alterado
}

// ============================================================
console.log("\n== 7) Imutabilidade de primitivos ==");
// ============================================================

let frase = "javascript";

frase.toUpperCase();            // retorna nova string, NÃO modifica a original
console.log(frase);             // "javascript"  — inalterado

frase = frase.toUpperCase();    // reatribuição necessária para "mudar"
console.log(frase);             // "JAVASCRIPT"

// ============================================================
console.log("\n== 8) Assincronismo com setTimeout (Event Loop) ==");
// ============================================================

console.log("Conceito: setTimeout entra na fila de callbacks e só roda DEPOIS que todo o código síncrono atual terminar.");

// Exemplo 1: A / B / C
console.log("A");                         // 1º — síncrono
setTimeout(() => console.log("B"), 0);   // 3º — fila (mesmo 0ms, espera o síncrono)
console.log("C");                         // 2º — síncrono
// Ordem: A → C → B

// Exemplo 2: dois timeouts
setTimeout(() => console.log("Timeout 100ms"), 100); // 5º
setTimeout(() => console.log("Timeout 0ms"),     0); // 4º
console.log("Código síncrono final");               // 3º
// Ordem: "Código síncrono final" → "Timeout 0ms" → "Timeout 100ms
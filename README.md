# Atividade Aula 02 — Fundamentos de JavaScript

Esta atividade apresenta uma **demonstração prática dos principais conceitos de JavaScript**, incluindo:

- Tipos primitivos
- Operadores
- Escopo léxico
- Shadowing
- Imutabilidade
- Assincronismo com Event Loop

## 📁 Arquivo

O código da atividade está no arquivo:


atividade-aula02.js


## ▶️ Como executar

Para rodar o arquivo utilizando **Node.js**, execute o seguinte comando no terminal:

```bash
node atividade-aula02.js
```
## 📚 Conceitos demonstrados
```
1. Tipos Primitivos

JavaScript possui alguns tipos primitivos fundamentais:

string

number

boolean

undefined

null

bigint

symbol

2. Operadores

São utilizados para realizar operações em valores e variáveis:

Aritméticos (+, -, *, /)

Comparação (==, ===, !=, >, <)

Lógicos (&&, ||, !)

3. Escopo Léxico

O escopo léxico determina onde uma variável pode ser acessada no código, baseado na estrutura do código fonte.

4. Shadowing

Ocorre quando uma variável declarada em um escopo interno tem o mesmo nome de uma variável em um escopo externo, "sobrescrevendo" temporariamente o acesso à variável externa.

5. Imutabilidade

Alguns valores em JavaScript não podem ser alterados diretamente, como strings e números. Em vez disso, novas versões são criadas.

6. Event Loop e Assincronismo

O Event Loop permite que JavaScript lide com operações assíncronas, como:

setTimeout

Promises

async/await

Isso permite executar tarefas sem bloquear a execução do programa.
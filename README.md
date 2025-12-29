Testes de Performance com K6 – API de Usuários
📌 Descrição do Projeto

Este projeto tem como objetivo a implementação de testes automatizados de performance utilizando a ferramenta k6, aplicados a uma API REST de usuários, desenvolvida ao longo do curso.

O teste exercita endpoints de cadastro, autenticação e acesso a recurso protegido, simulando múltiplos usuários simultâneos e validando requisitos funcionais e não funcionais, como tempo de resposta e estabilidade.

🛠️ Tecnologias Utilizadas

k6 – Testes de performance

JavaScript (ES6)

Faker (k6 jslib) – Geração de dados dinâmicos

Node.js (apenas para geração do relatório HTML)

k6-reporter – Relatório de execução em HTML

📂 Estrutura do Projeto
test/
 └── k6/
     ├── helpers/
     │   ├── auth.js
     │   └── users.js
     ├── data/
     │   └── users.json
     ├── tests/
     │   └── test.js
     └── README.md

📁 Descrição das pastas

helpers/: funções reutilizáveis para chamadas HTTP (cadastro e login)

data/: dados externos para testes orientados a dados (Data-Driven Testing)

tests/: scripts principais de teste k6

README.md: documentação do projeto

🚀 Como Executar o Teste
1️⃣ Pré-requisitos

Node.js instalado

k6 instalado

API em execução localmente

2️⃣ Executar o teste
k6 run tests/test.js


Ou definindo a URL da API por variável de ambiente:

k6 run -e BASE_URL=http://localhost:3000 tests/test.js

📊 Relatório de Execução em HTML
1️⃣ Gerar saída JSON
k6 run --out json=resultado.json tests/test.js

2️⃣ Gerar relatório HTML
npm install -g k6-reporter
k6-reporter resultado.json --output resultado.html


O arquivo resultado.html contém:

Tempo médio de resposta

Percentis

Taxa de erro

Resultados dos thresholds

🧠 Conceitos Aplicados

A seguir, são descritos os conceitos exigidos na atividade e onde cada um foi aplicado no código.

✔️ Thresholds

Utilizados para definir critérios de sucesso do teste de performance.

thresholds: {
  http_req_duration: ['p(95)<500'],
  register_user_duration: ['avg<400'],
}

✔️ Checks

Validações funcionais da resposta da API.

check(res, {
  'status é 200 ou 201': (r) => r.status === 200 || r.status === 201,
  'resposta não vazia': (r) => r.body !== '',
});

✔️ Helpers

Funções reutilizáveis para evitar duplicação de código.

📁 helpers/users.js
📁 helpers/auth.js

✔️ Trends

Métrica customizada para medir o tempo de execução do cadastro de usuários.

const registerTrend = new Trend('register_user_duration');

✔️ Faker

Utilizado para geração de dados dinâmicos (emails únicos), evitando conflitos de cadastro.

import { Faker } from "k6/x/faker";

const email = faker.person.email();

✔️ Variável de Ambiente

Permite executar o teste em diferentes ambientes (local, homologação, produção).

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

✔️ Stages

Configuração de carga gradual para simular crescimento e queda de usuários.

stages: [
  { duration: '10s', target: 5 },
  { duration: '20s', target: 10 },
  { duration: '10s', target: 0 },
]

✔️ Reaproveitamento de Resposta

O email criado no cadastro é reutilizado no login, e o token retornado é usado em requisições autenticadas.

✔️ Uso de Token de Autenticação

O token JWT retornado no login é enviado no header Authorization.

Authorization: `Bearer ${token}`

✔️ Data-Driven Testing

Utilização de dados externos a partir do arquivo:

📁 data/users.json

Os dados são consumidos dinamicamente durante a execução do teste.

✔️ Groups

Organização lógica dos cenários de teste.

group('Cadastro de usuário', () => { ... });
group('Login do usuário criado', () => { ... });
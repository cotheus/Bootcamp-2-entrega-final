# Calculadora PWA

Um simples PWA de calculadora feito com JavaScript, Node.js e Docker.

## Arquitetura

O projeto é uma repo de dois applicativos:

- `apps/web`: O PWA frontend.
- `apps/api`: O Node.js backend.

## Rodando o projeto

Para rodar o projeto é necessário Docker e Docker Compose.

1. Clone o repositório.
2. Rode `docker-compose up`.

O PWA ficará disponível em `http://localhost:8080`.

## Testando

Para rodar os testes é necessário Node.js e npm.

1. Rode `npm install` em `apps/web` e `apps/api`.
2. Rode `npm test` em `apps/web` e `apps/api`.

Integrantes do grupo:
- Júlia Mesquita Porto dos Reis - RA 22454572
- Matheus Couto Nogueira - RA 22505474

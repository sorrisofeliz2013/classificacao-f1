# Classificação da Fórmula 1

Aplicação web que consulta e exibe a classificação atual e histórica de pilotos e construtores da Fórmula 1, construída com **HTML, CSS e JavaScript** puros consumindo uma API externa.

**Acesse o site no ar:** https://sorrisofeliz2013.github.io/classificacao-f1/

## O que a página faz

- Alterna entre **Pilotos** e **Construtores** com tabela dinâmica
- Permite escolher a temporada (atual, 2026, 2025, 2024 e 2021)
- Exibe mensagens de carregamento e tratamento de erro caso a requisição falhe
- Layout responsivo com tabela adaptada para telas menores

## Tecnologias utilizadas

- HTML5
- CSS3 (Flexbox, media queries e tabela com rolagem horizontal)
- JavaScript (`fetch`, `async`/`await`, `try`/`catch`/`finally` e manipulação do DOM)
- Dados via [f1api.dev](https://f1api.dev) (API pública e não oficial para uso pessoal/não comercial)

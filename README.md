# Moldar Centro Estético: landing page

Página de apresentação, responsiva, para um centro estético de Perdões (MG). O objetivo é mostrar os tratamentos e levar o visitante ao contato pelo WhatsApp.

Site publicado: https://drkk71.github.io/site-teste/

![Página inicial da Moldar Centro Estético](docs/landing_site-teste.jpg)

## O que o projeto faz

- Apresenta a clínica e os tratamentos oferecidos.
- Permite escolher o tratamento e abrir o WhatsApp com uma mensagem já preenchida, que informa que a pessoa veio pelo site.
- Menu adaptado para celular e seção de perguntas frequentes.
- Layout responsivo, de celular a computador.
- SEO básico: título, descrição, ícone, metadados de compartilhamento, dados estruturados, `robots.txt` e `sitemap.xml`.

## Tecnologias

HTML5, CSS3 e JavaScript puro, sem frameworks nem etapa de build.

## Como rodar

Abra o arquivo `index.html` no navegador. Para testar com um servidor local, rode na pasta do projeto:

```bash
python -m http.server 8080
```

e acesse http://localhost:8080.

## Estrutura

- `index.html`: textos, estrutura e metadados
- `styles.css` e `proposta.css`: estilos e adaptação responsiva
- `script.js` e `proposta.js`: menu, escolha de tratamentos, perguntas frequentes e botões de contato
- `assets/`: imagens

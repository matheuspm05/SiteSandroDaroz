# Site Dr. Sandro Daroz

Landing page institucional desenvolvida para o Dr. Sandro Daroz, cirurgiao-dentista com foco em implantodontia e atendimento em Cachoeiro de Itapemirim e Vitoria.

O objetivo principal do site e apresentar o profissional, transmitir confianca e levar o paciente ao WhatsApp para tirar duvidas e agendar uma avaliacao.

## Tecnologias

- React
- JavaScript
- Tailwind CSS
- Vite

## Funcionalidades

- Landing page responsiva em pagina unica
- Hero com chamada principal para WhatsApp
- Secoes de apresentacao, tratamentos, consultorios, galeria e contato
- Dois consultorios com links para WhatsApp e Google Maps
- Menu mobile
- Botao flutuante de WhatsApp
- Dados centralizados para facilitar manutencao

## Como rodar o projeto

Instale as dependencias:

```bash
npm install
```

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

Depois, abra o endereco mostrado no terminal.

## Comandos disponiveis

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Onde editar os dados

As informacoes principais do site ficam concentradas em:

```text
src/data/siteData.js
```

Nesse arquivo voce pode alterar:

- Nome, CRO e textos do dentista
- Numeros de WhatsApp
- Enderecos dos consultorios
- Links do Google Maps
- Tratamentos
- Textos institucionais
- Imagens da galeria
- Link do Instagram

## Estrutura principal

```text
src/
  components/
    About.jsx
    CTASection.jsx
    Clinics.jsx
    Footer.jsx
    Gallery.jsx
    Header.jsx
    Hero.jsx
    Treatments.jsx
    TrustSection.jsx
    WhatsAppFloatingButton.jsx
    WhatsAppMenu.jsx
  data/
    siteData.js
  hooks/
    useDismissibleMenu.js
```

## Assets

As imagens e icones ficam em:

```text
public/images/
public/icons/
```

As imagens da galeria ja usam versoes otimizadas em `WebP` para melhorar o carregamento da pagina.

## Publicacao no GitHub Pages

O projeto ja esta preparado para deploy automatico no GitHub Pages com GitHub Actions.

Depois de subir o repositorio para o GitHub:

1. Abra `Settings` > `Pages`.
2. Em `Build and deployment`, selecione `GitHub Actions`.
3. Faca push na branch `main`.

O workflow em:

```text
.github/workflows/deploy.yml
```

vai instalar as dependencias, gerar o build e publicar automaticamente.

Como o repositorio esperado e `site-dr-sandro`, o Vite esta configurado com:

```js
base: '/site-dr-sandro/'
```

Se voce publicar com outro nome de repositorio, altere esse valor em:

```text
vite.config.js
```

Para gerar a versao de producao localmente:

```bash
npm run build
```

Os arquivos finais serao gerados na pasta:

```text
dist/
```

Esse projeto pode ser publicado facilmente em servicos como Vercel, Netlify ou GitHub Pages.

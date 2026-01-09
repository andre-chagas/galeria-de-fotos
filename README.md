# Galeria de Fotos

Aplicação web simples que exibe uma galeria de fotos, com busca em tempo real pelo nome da foto, construída com HTML5, CSS (Tailwind CSS) e JavaScript. As fotos utilizam imagens do litoral brasileiro via Unsplash Source, exibindo o nome da praia e, abaixo, o nome da pessoa.

## Como executar localmente
- Baixe/clique duas vezes em `index.html` para abrir no navegador, ou
- Sirva a pasta com qualquer servidor estático (ex.: `npx serve .`, Live Server do VS Code).

## Funcionalidades
- Header com título “Galeria de Fotos”
- Barra de busca acima do grid
- Busca em tempo real por nome da praia (título da foto)
- Grid responsivo (1–4 colunas) com efeito de hover (escala/sombra)
- Mensagem “Nenhuma foto encontrada” quando não há resultados
- Footer com copyright

## Tecnologias utilizadas
- HTML5
- JavaScript (ES6+)
- Tailwind CSS via CDN (Play CDN)
- Imagens via https://source.unsplash.com (sem necessidade de chave), com consultas de praias do Brasil

## Estrutura do projeto
- `index.html`: estrutura da página e import do Tailwind
- `main.js`: dataset com nomes de praias (título) e nomes populares brasileiros (subtítulo), URLs do Unsplash Source, renderização e filtragem por título

## Publicar no GitHub
1. Crie um repositório no GitHub (público ou privado).
2. No diretório do projeto, execute:
   ```bash
   git init
   git add .
   git commit -m "Galeria de Fotos: versão inicial"
   git branch -M main
   git remote add origin https://github.com/<seu-usuario>/<seu-repo>.git
   git push -u origin main
   ```
3. Abra o repositório no GitHub e verifique os arquivos.

## Observações
- Para uso em produção, considere instalar Tailwind via build tool (PostCSS/Vite) para performance e controle de estilos.

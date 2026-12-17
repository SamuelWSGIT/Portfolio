# Samuel Almeida — Portfólio

Portfólio profissional em React e TypeScript, com conteúdo em português e inglês, tema claro/escuro e layout responsivo. O conteúdo reúne experiência em suporte e infraestrutura, projetos web e os estudos atuais para Analista de SOC na Alura.

## Requisitos

- Node.js 20 ou superior
- npm

## Começar

```bash
npm install
npm run dev
```

## Qualidade

```bash
npm run check
npm run test
npm run build
```

`npm run build` executa a checagem estrita do TypeScript, os testes de interface e depois gera o site de produção com Vite.

## Organização

```text
src/
  App.tsx                 # Preferências de idioma/tema e composição das seções
  main.tsx                # Inicialização do React
  components/
    Header/               # index.tsx e style.css do cabeçalho
    Hero/                 # index.tsx e style.css da apresentação inicial
    About/                # index.tsx e style.css da seção sobre
    Experience/           # index.tsx e style.css da experiência para Suporte
    Projects/             # index.tsx e style.css dos projetos
    Resume/               # index.tsx e style.css dos currículos
    Footer/               # index.tsx e style.css do rodapé
    Reveal/               # index.tsx e style.css da animação de entrada
  data/content.ts         # Conteúdo localizado em português e inglês
  index.css               # Tokens, temas, estilos base e utilitários compartilhados
  test/                   # Testes de interação e conteúdo
  types.ts                # Tipos compartilhados da aplicação
public/
  curriculos/             # PDFs direcionados para Suporte e Full Stack
  img/
    samuel-tech-portrait-generated.png # Retratos do hero por perfil profissional
    samuel-tech-portrait-fullstack-generated.png
    samuel-tech-portrait-soc-generated.png
    samuel-profile-about.jpeg # Foto do cartão "Por trás da tecnologia"
    projects/                 # Capturas de demonstração dos projetos
      gamerflow-demo.jpg
      neon-focus-demo.jpg
      hermex-demo.jpg
```

## Convenções do projeto

- Use TypeScript para componentes e dados (`.tsx` e `.ts`).
- Mantenha cada componente em sua pasta com `index.tsx` e `style.css`; deixe em `src/index.css` apenas estilos globais e compartilhados.
- Mantenha os textos equivalentes nos dois idiomas em `src/data/content.ts`.
- Prefira HTML semântico, foco visível, texto alternativo e controles acessíveis por teclado.
- Respeite `prefers-reduced-motion` ao adicionar animações.
- Mantenha cores e espaçamentos nos tokens CSS e teste larguras mobile e desktop.
- Edite o currículo somente com arquivos fornecidos e confirmados pelo Samuel; não apresente uma versão geral como currículo personalizado.
- Rode `npm run check`, `npm run test` e `npm run build` antes de publicar alterações.

## Próximas atualizações de conteúdo

Os currículos de Suporte e Full Stack estão disponíveis em português e inglês e incluem competências alinhadas às experiências e estudos descritos no perfil. A versão de Cibersegurança está marcada como em desenvolvimento e será disponibilizada após a consolidação da trilha de SOC. Cursos ou certificados específicos do LinkedIn podem ser acrescentados quando forem confirmados.

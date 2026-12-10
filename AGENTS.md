# Instruções do projeto

## Stack e estrutura

- Aplicação React 18 com TypeScript estrito e Vite.
- `src/App.tsx` coordena estado de idioma/tema e compõe as seções.
- `src/components/` contém pastas de componentes independentes; cada pasta reúne `index.tsx` e `style.css`.
- `src/data/content.ts` é a fonte dos textos em português e inglês.
- `src/index.css` contém tokens, temas, resets e estilos compartilhados; regras de cada componente ficam em seu `style.css`.
- `src/test/` contém os testes de interação da interface.

## Regras para alterações

- Escreva componentes e lógica nova em TypeScript (`.tsx`/`.ts`).
- Atualize os dois idiomas quando alterar conteúdo visível.
- Não invente datas, credenciais, experiência ou estatísticas; mantenha o perfil atual verificável.
- Preserve navegação por teclado, estados de foco, texto alternativo e suporte a movimento reduzido.
- Antes de concluir, execute `npm run check`, `npm run test` e `npm run build`.

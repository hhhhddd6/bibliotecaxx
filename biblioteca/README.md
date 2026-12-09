# Bleood

Catálogo de obras de Friedrich Nietzsche (tema claro em cinza e branco, tema escuro em preto e vermelho sangue), feito com React 18, Vite, Tailwind CSS v4 e shadcn/ui.
Filtro por gênero, empréstimos com contador, reserva por e-mail, consulta de disponibilidade, painel de atividade e tema claro/escuro.

## Como rodar

```bash
npm install
npm run dev
```

## Decisões técnicas

- **Layout:** barra superior, barra lateral com a biblioteca do leitor, painel principal com cartões e barra inferior (inspirado em apps de streaming de música).

- **Capas:** imagens em `public/capas/`, referenciadas pelo campo `cover` de cada livro em `src/data/books.js`.
- **Fontes:** EB Garamond (texto) e UnifrakturCook (logotipo), via Google Fonts no `index.html`.

- **Estado elevado:** `generoAtivo` e `emprestimos` vivem no `App` e descem por props.
- **Estado mínimo:** `emprestimos` guarda só os ids; o contador `Empréstimos (n)` é `emprestimos.length`.
- **Imutabilidade:** `[...anteriores, id]` e `filter`, nunca `push`.
- **Dark mode:** `@custom-variant dark` no `index.css` + classe `dark` no elemento raiz do `App`.
- **Observer:** `src/lib/eventBus.js` (`subscribe` devolve o unsubscribe; `emit` publica).

## RF7: ordem no console

Ordem: `sincrono`, `microtask`, `macrotask`.
O código síncrono roda primeiro na **call stack**. Quando ela esvazia, o event loop executa todas as **microtasks** (callbacks de `Promise.then`). Só depois pega uma **macrotask** (callback de `setTimeout`), mesmo com 0 ms de espera.

## Diagrama do Observer

```mermaid
flowchart LR
  A[App / BookCard / ReservationForm] -- emit --> B[eventBus]
  B -- notifica --> C[ActivityPanel]
  C -- subscribe no useEffect --> B
  C -. cleanup: unsubscribe .-> B
```

## Capturas de tela

(adicionar: desktop, celular e tema escuro)

## Commits

(colar aqui a saída de `git log --oneline`)

Bleood

Catálogo de biblioteca digital com as obras de Friedrich Nietzsche, feito com React 18, Vite, Tailwind CSS v4 e shadcn/ui.

Dá para filtrar os livros por gênero, emprestar e devolver, reservar por e-mail, consultar a disponibilidade de cada obra, acompanhar as últimas ações num painel de atividade e alternar entre o tema claro e o escuro.

Por que Nietzsche e por que esse visual
Tema: eu já tinha livros do Nietzsche em casa, então escolhi o autor para o catálogo. Assim foi mais fácil montar dados reais (títulos, páginas e gêneros) em vez de inventar um acervo.
Layout: me inspirei no Spotify: barra superior, barra lateral com a "biblioteca" do leitor, painel principal com cartões de capa quadrada, filtros em formato de pílula e uma barra inferior. O botão "Emprestar" aparece sobre a capa ao passar o mouse, como o botão de play do Spotify. É só inspiração de organização: não usei logotipo, identidade nem código do Spotify.
Visual: o tema claro usa branco e cinza, e o tema escuro usa preto e vermelho sangue. O logotipo usa uma fonte gótica (UnifrakturCook) e o texto usa EB Garamond, para dar um ar antigo.
Como rodar
bash
npm install
npm run dev

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173). Para gerar o build de produção:

bash
npm run build
Tecnologias
React 18 com componentes funcionais e hooks (sem TypeScript)
Vite
Tailwind CSS v4, pelo plugin @tailwindcss/vite
shadcn/ui (Button, Input e Card)
Fontes EB Garamond e UnifrakturCook, pelo Google Fonts
Estrutura
src/
  data/books.js          # catálogo: books e genres
  lib/eventBus.js        # event bus (Observer): subscribe e emit
  lib/availability.js    # simulação de requisição com Promise e setTimeout
  lib/utils.js           # função cn() para juntar classes
  components/
    Header.jsx           # nome, contador de empréstimos e botão de tema
    FilterBar.jsx        # filtro por gênero
    BookGrid.jsx         # grade de livros
    BookCard.jsx         # cartão com capa, empréstimo e consulta
    LoanPanel.jsx        # "Sua biblioteca": livros emprestados e devolução
    ReservationForm.jsx  # reserva por e-mail com validação
    ActivityPanel.jsx    # atividade recente (Observer + useEffect)
    Footer.jsx           # horário de funcionamento
    ui/                  # Button, Input e Card
public/capas/            # imagens das capas
Requisitos do trabalho
Requisito	Onde está
RF1: estrutura e dados separados	componentes em src/components/, catálogo em src/data/books.js, leitura com desestruturação
RF2: layout responsivo	grade grid-cols-1 sm:grid-cols-2 md:grid-cols-3, hidden ... sm:inline no Header, flex-col ... sm:flex-row no Footer, hover:, focus: e group-hover:
RF3: filtro por gênero	estado generoAtivo no App, aria-pressed nos botões, gênero "Todos"
RF4: empréstimos com contador	estado emprestimos no App, atualização imutável, botão Devolver
RF5: reserva por e-mail	input controlado, preventDefault, trim() e validação de formato
RF6: dark mode e shadcn/ui	classe dark no elemento raiz, @custom-variant dark no CSS, Button, Input e Card em uso
RF7: consulta de disponibilidade	checkAvailability com Promise e setTimeout, estado "Consultando..."
RF8: painel de atividade	eventBus.js e ActivityPanel.jsx com useEffect e cleanup
Decisões técnicas
Lifting state up: generoAtivo e emprestimos ficam no App e descem por props. A FilterBar não guarda estado próprio, para os dois não divergirem.
Estado mínimo: emprestimos guarda só os ids dos livros. O contador Empréstimos (n) vem de emprestimos.length, sem um segundo estado, e a lista do painel lateral é derivada com filter.
Atualização imutável: emprestar usa [...anteriores, id] e devolver usa filter. Nunca uso push nem altero o array do estado.
Livro indisponível: o botão fica desabilitado, e a função emprestar também confere available e se o livro já foi emprestado.
Dark mode: a classe dark é colocada no div que envolve toda a aplicação, e o Tailwind v4 reconhece essa estratégia pela linha @custom-variant dark no index.css.
key estável: todas as listas usam o id do livro, nunca o índice.
Capas: ficam em public/capas/ e cada livro tem um campo cover com o caminho da imagem.
RF7: o que aparece primeiro no console?
js
console.log("sincrono");
Promise.resolve().then(() => console.log("microtask"));
setTimeout(() => console.log("macrotask"), 0);

A ordem é sincrono, microtask e macrotask.

O código síncrono roda primeiro, direto na call stack, até ela ficar vazia. Quando a stack esvazia, o event loop executa todas as microtasks pendentes, que são os callbacks de Promise.then. Só depois ele pega uma macrotask, que é o callback do setTimeout, mesmo com 0 ms de espera. Por isso a microtask sempre aparece antes da macrotask.

Na consulta de disponibilidade, o setTimeout simula o tempo de resposta de uma requisição e a Promise resolve depois dele. Enquanto isso, o botão mostra "Consultando...".

Observer: eventBus e painel de atividade
emit(mensagem)
notifica ouvintes
subscribe dentro douseEffect
cleanup: unsubscribe aodesmontar
App / BookCard /ReservationForm
eventBus
ActivityPanel

Quem executa uma ação (emprestar, devolver, filtrar, reservar ou consultar) chama emit do eventBus. O ActivityPanel se inscreve com subscribe dentro de um useEffect. A função subscribe devolve uma função de cancelamento, que o useEffect retorna como cleanup. Assim, ao ocultar e mostrar o painel, a inscrição é removida e refeita, e os eventos não se duplicam. O painel começa vazio e mostra só as 5 últimas ações.

Capturas de tela
Desktop	Celular	Tema escuro
desktop	celular	tema escuro
Uso de ferramentas de IA

Usei uma ferramenta de IA (Claude) como apoio neste trabalho, para gerar a base do código e tirar dúvidas de instalação e configuração. Revisei o código e estudei o que ele faz, mas parte do que está aqui foi escrita com essa ajuda, e deixo isso declarado como o enunciado pede.

Crédito das capas

As capas dos livros pertencem às suas respectivas editoras e autores, e estão aqui apenas para fins educacionais, como parte de um trabalho acadêmico.
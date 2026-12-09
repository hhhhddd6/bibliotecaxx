import { useState } from "react";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import BookGrid from "@/components/BookGrid";
import LoanPanel from "@/components/LoanPanel";
import ReservationForm from "@/components/ReservationForm";
import ActivityPanel from "@/components/ActivityPanel";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { books } from "@/data/books";
import { emit } from "@/lib/eventBus";

export default function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos"); 
  const [emprestimos, setEmprestimos] = useState([]); 
  const [tema, setTema] = useState("light");
  const [painelAberto, setPainelAberto] = useState(true);

  const livrosEmprestados = books.filter((book) => emprestimos.includes(book.id));

  function selecionarGenero(genero) {
    setGeneroAtivo(genero);
    emit(`Filtro aplicado: ${genero}`);
  }

  function emprestar(book) {
    if (!book.available || emprestimos.includes(book.id)) return;
    setEmprestimos((anteriores) => [...anteriores, book.id]);
    emit(`Livro emprestado: ${book.title}`);
  }

  function devolver(id) {
    const book = books.find((b) => b.id === id);
    setEmprestimos((anteriores) => anteriores.filter((item) => item !== id));
    emit(`Livro devolvido: ${book.title}`);
  }

  return (
    <div id="topo" className={tema === "dark" ? "dark" : ""}>
      <div className="flex min-h-screen flex-col gap-2 bg-gray-200 p-2 text-gray-900 dark:bg-black dark:text-neutral-200">
        <Header
          totalEmprestimos={emprestimos.length}
          tema={tema}
          onAlternarTema={() => setTema((t) => (t === "dark" ? "light" : "dark"))}
        />
        <div className="flex flex-1 flex-col gap-2 lg:flex-row">
          <aside className="space-y-4 rounded-lg bg-white p-4 lg:w-80 lg:shrink-0 dark:bg-neutral-900">
            <LoanPanel livrosEmprestados={livrosEmprestados} onDevolver={devolver} />
            <div className="border-t border-gray-200 pt-4 dark:border-neutral-800">
              <ReservationForm />
            </div>
            <div className="border-t border-gray-200 pt-4 dark:border-neutral-800">
              <Button variant="ghost" size="sm" className="mb-2" onClick={() => setPainelAberto((a) => !a)}>
                {painelAberto ? "Ocultar atividade" : "Mostrar atividade"}
              </Button>
              {painelAberto && <ActivityPanel />}
            </div>
          </aside>
          <main className="min-w-0 flex-1 space-y-4 rounded-lg bg-linear-to-b from-gray-300 to-white to-40% p-4 sm:p-6 dark:from-sangue/50 dark:to-neutral-900">
            <h2 className="text-3xl font-bold">Obras de Friedrich Nietzsche</h2>
            <FilterBar generoAtivo={generoAtivo} onSelecionar={selecionarGenero} />
            <BookGrid generoAtivo={generoAtivo} emprestimos={emprestimos} onEmprestar={emprestar} />
          </main>
        </div>
        <Footer />
      </div>
    </div>
  );
}

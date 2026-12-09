import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { checkAvailability } from "@/lib/availability";
import { emit } from "@/lib/eventBus";
import { cn } from "@/lib/utils";

export default function BookCard({ book, emprestado, onEmprestar }) {
  const { title, author, genre, pages, available, cover } = book;
  const [consulta, setConsulta] = useState(null);

  async function consultar() {
    setConsulta("loading");
    const disponivel = await checkAvailability(book);
    setConsulta(disponivel ? "Disponível para empréstimo" : "Indisponível no momento");
    emit(`Consulta concluída: ${title}`);
  }

  return (
    <Card className="group border-0 bg-gray-100 p-3 shadow-none transition-colors hover:bg-gray-200 dark:bg-neutral-900 dark:hover:bg-neutral-800">
      <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-md bg-gray-300 shadow-lg dark:bg-black">
        <img
          src={cover}
          alt={`Capa do livro ${title}`}
          loading="lazy"
          className="h-full w-auto transition-transform group-hover:scale-105"
        />
        <Button
          size="sm"
          className={cn(
            "absolute bottom-2 right-2 rounded-full shadow-lg transition",
            emprestado
              ? "opacity-100"
              : "sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100"
          )}
          disabled={!available || emprestado}
          onClick={() => onEmprestar(book)}
        >
          {emprestado ? "Emprestado" : available ? "Emprestar" : "Indisponível"}
        </Button>
      </div>
      <CardContent className="px-0 pb-0 pt-3">
        <h2 className="truncate font-bold leading-tight">{title}</h2>
        <p className="truncate text-sm text-gray-600 dark:text-neutral-400">{author}</p>
        <p className="mt-1 text-xs text-gray-500">{`${genre} · ${pages} páginas${available ? "" : " · Indisponível"}`}</p>
        <p className="mt-1 h-5 text-sm font-medium" aria-live="polite">
          {consulta === "loading" ? "Consultando..." : consulta}
        </p>
      </CardContent>
      <CardFooter className="p-0 pt-1">
        <Button size="sm" variant="ghost" className="-ml-2 h-7 px-2 text-xs" disabled={consulta === "loading"} onClick={consultar}>
          Consultar disponibilidade
        </Button>
      </CardFooter>
    </Card>
  );
}

import { Button } from "@/components/ui/button";
import { genres } from "@/data/books";
import { cn } from "@/lib/utils";

export default function FilterBar({ generoAtivo, onSelecionar }) {
  return (
    <nav aria-label="Filtrar por gênero" className="flex flex-wrap gap-2">
      {["Todos", ...genres].map((genero) => {
        const ativo = genero === generoAtivo;
        return (
          <Button
            key={genero}
            size="sm"
            variant={ativo ? "default" : "ghost"}
            className={cn("h-8 rounded-full px-4", !ativo && "bg-gray-200 dark:bg-neutral-800")}
            aria-pressed={ativo}
            onClick={() => onSelecionar(genero)}
          >
            {genero}
          </Button>
        );
      })}
    </nav>
  );
}

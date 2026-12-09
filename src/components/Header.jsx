import { Button } from "@/components/ui/button";

export default function Header({ totalEmprestimos, tema, onAlternarTema }) {
  return (
    <header className="flex items-center justify-between gap-3 px-2 py-1">
      <div className="flex items-baseline gap-3">
        <h1 className="font-gotico text-4xl">Bleood</h1>
        <p className="hidden text-sm text-gray-500 sm:inline dark:text-neutral-400">Obras de Friedrich Nietzsche</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="flex h-9 items-center rounded-full bg-white px-4 text-sm font-bold dark:bg-neutral-900">
          {`Empréstimos (${totalEmprestimos})`}
        </span>
        <Button variant="outline" size="sm" className="h-9 rounded-full" onClick={onAlternarTema}>
          {tema === "dark" ? "Tema claro" : "Tema escuro"}
        </Button>
      </div>
    </header>
  );
}

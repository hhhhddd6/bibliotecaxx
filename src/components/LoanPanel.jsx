import { Button } from "@/components/ui/button";

export default function LoanPanel({ livrosEmprestados, onDevolver }) {
  return (
    <section>
      <h2 className="mb-3 text-lg font-bold">Sua biblioteca</h2>
      {livrosEmprestados.length === 0 ? (
        <p className="text-sm text-gray-500">Nenhum livro emprestado. Passe o mouse sobre uma capa e escolha um.</p>
      ) : (
        <ul className="space-y-1">
          {livrosEmprestados.map(({ id, title, author, cover }) => (
            <li key={id} className="flex items-center gap-3 rounded-md p-2 hover:bg-gray-100 dark:hover:bg-neutral-800">
              <img src={cover} alt="" className="h-12 w-12 rounded object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{title}</p>
                <p className="truncate text-xs text-gray-500">{`Emprestado · ${author}`}</p>
              </div>
              <Button size="sm" variant="ghost" onClick={() => onDevolver(id)}>
                Devolver
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

import { useEffect, useState } from "react";
import { subscribe } from "@/lib/eventBus";

export default function ActivityPanel() {
  const [atividades, setAtividades] = useState([]);

  useEffect(() => {
    const cancelar = subscribe((evento) => {
      setAtividades((anteriores) => [evento, ...anteriores].slice(0, 5));
    });
    return cancelar;
  }, []);

  return (
    <section>
      <h2 className="mb-3 text-lg font-bold">Atividade recente</h2>
        {atividades.length === 0 ? (
          <p className="text-sm text-gray-500">Nada por aqui ainda.</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {atividades.map(({ id, mensagem }) => (
              <li key={id}>{mensagem}</li>
            ))}
          </ul>
        )}
    </section>
  );
}

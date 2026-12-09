import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { emit } from "@/lib/eventBus";

function emailValido(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}

export default function ReservationForm() {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [confirmacao, setConfirmacao] = useState("");

  function aoEnviar(event) {
    event.preventDefault();
    const limpo = email.trim();
    if (!limpo || !emailValido(limpo)) {
      setErro("Digite seu e-mail para continuar.");
      setConfirmacao("");
      return;
    }
    setErro("");
    setConfirmacao(`Reserva enviada para ${limpo}.`);
    emit(`Reserva enviada: ${limpo}`);
    setEmail("");
  }

  function aoMudar(event) {
    setEmail(event.target.value);
    setErro(""); 
  }

  return (
    <section>
      <h2 className="mb-3 text-lg font-bold">Reservar por e-mail</h2>
        <form onSubmit={aoEnviar} className="flex flex-col gap-2" noValidate>
          <label htmlFor="email-reserva" className="text-sm">Seu e-mail</label>
          <Input id="email-reserva" value={email} onChange={aoMudar} placeholder="voce@exemplo.com" />
          {erro && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{erro}</p>}
          {confirmacao && <p className="text-sm text-gray-700 dark:text-neutral-300">{confirmacao}</p>}
          <Button type="submit">Reservar</Button>
        </form>
    </section>
  );
}

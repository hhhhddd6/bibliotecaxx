const listeners = new Set();
let contador = 0;

/**
 * Inscreve um ouvinte.
 * @param {(evento: {id: number, mensagem: string}) => void} ouvinte
 * @returns {() => void} Função para cancelar a inscrição
 */
export function subscribe(ouvinte) {
  listeners.add(ouvinte);
  return () => {
    listeners.delete(ouvinte);
  };
}

export function emit(mensagem) {
  contador += 1;
  const evento = { id: contador, mensagem };
  listeners.forEach((ouvinte) => ouvinte(evento));
}

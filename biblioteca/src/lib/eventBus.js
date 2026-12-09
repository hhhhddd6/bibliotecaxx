// Event bus (padrão Observer): quem age publica com emit, quem observa assina com subscribe.
const listeners = new Set();
let contador = 0;

/**
 * Inscreve um ouvinte.
 * @param {(evento: {id: number, mensagem: string}) => void} ouvinte
 * @returns {() => void} função que cancela a inscrição (usada no cleanup do useEffect)
 */
export function subscribe(ouvinte) {
  listeners.add(ouvinte);
  return () => {
    listeners.delete(ouvinte);
  };
}

/** Publica uma mensagem para todos os ouvintes inscritos. */
export function emit(mensagem) {
  contador += 1;
  const evento = { id: contador, mensagem };
  listeners.forEach((ouvinte) => ouvinte(evento));
}

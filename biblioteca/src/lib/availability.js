/**
 * Simula uma requisição de rede: responde depois de alguns milissegundos.
 * @param {{available: boolean}} book
 * @returns {Promise<boolean>}
 */
export function checkAvailability(book) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(book.available), 900);
  });
}

/**
 * Verifica a disponibilidade de um livro.
 * @param {{available: boolean}} book
 * @returns {Promise<boolean>}
 */
export function checkAvailability(book) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(book.available), 900);
  });
}

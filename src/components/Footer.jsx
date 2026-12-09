export default function Footer() {
  return (
    <footer className="flex flex-col gap-2 rounded-lg bg-white px-4 py-3 text-sm text-gray-600 sm:flex-row sm:items-center sm:justify-between dark:bg-neutral-900 dark:text-neutral-400">
      <p>Aberta de segunda a sexta, das 8h às 17h. Deus está morto, a biblioteca não.</p>
      <p>Sábados, das 8h às 12h.</p>
      <a href="#topo" className="underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-700 dark:hover:text-white dark:focus:ring-sangue-claro">
        Voltar ao topo
      </a>
    </footer>
  );
}

import { Blob } from "../components/Blob";
import { Button } from "../components/Button";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function NotFound() {
  useDocumentTitle("Página não encontrada");

  return (
    <div className="relative overflow-hidden bg-brand-blue-50/50 py-24 md:py-32">
      <Blob className="pointer-events-none absolute -top-16 -left-16 h-56 w-56 text-brand-coral-400/25 md:h-72 md:w-72" />
      <Blob className="pointer-events-none absolute -right-10 -bottom-20 h-48 w-48 text-brand-blue-400/25 md:h-64 md:w-64" />

      <div className="relative mx-auto max-w-lg px-6 text-center">
        <span className="mb-4 inline-flex rounded-full bg-brand-coral-100 px-4 py-1 text-sm font-semibold text-brand-coral-700">
          Erro 404
        </span>
        <h1 className="text-4xl font-bold text-ink md:text-5xl">
          Página não encontrada
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink-soft">
          A página que você procura não existe ou foi movida.
        </p>
        <Button href="/" variant="primary" className="mt-8">
          Voltar para o início
        </Button>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import photo from "../assets/foto-izabel.jpeg";
import { Blob } from "../components/Blob";
import { Reveal } from "../components/Reveal";
import { SectionContainer } from "../components/SectionContainer";
import { SectionHeading } from "../components/SectionHeading";
import { AUTHOR_NAME } from "../constants";

export function SobreAutora() {
  return (
    <div className="overflow-hidden bg-brand-blue-50/60">
      <SectionContainer id="sobre-a-autora" className="py-20 md:py-32">
        <div className="grid gap-12 md:grid-cols-[360px_1fr] md:items-center">
          <Reveal className="relative mx-auto w-72 md:w-full">
            <Blob className="pointer-events-none absolute -inset-8 -z-10 text-accent-mustard/30" />
            <img
              src={photo}
              alt={`${AUTHOR_NAME}, autora do livro`}
              width={1134}
              height={1512}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full rounded-2xl object-cover shadow-soft-lg"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading eyebrow="Sobre a autora" title={AUTHOR_NAME} />
            <p className="mb-6 max-w-xl text-xl leading-relaxed text-ink-soft">
              Izabel Devecchi é educadora, cristã e apaixonada por crianças —
              uma combinação que se reflete em cada história que escreve,
              sempre com valores, carinho e fé no coração.
            </p>
            <Link
              to="/sobre-mim"
              className="inline-flex text-base font-semibold text-brand-blue-600 underline decoration-2 underline-offset-4 transition-colors hover:text-brand-coral-600"
            >
              Conheça mais sobre a autora →
            </Link>
          </Reveal>
        </div>
      </SectionContainer>
    </div>
  );
}

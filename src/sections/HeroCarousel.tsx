import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { livros } from "../data/livros";

const AUTOPLAY_MS = 4500;

const carrosselLivros = livros.filter((livro) => Boolean(livro.capa));

const slideVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction > 0 ? 28 : -28 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -28 : 28 }),
};

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const livro = carrosselLivros[index];

  const goTo = (newIndex: number, dir: number) => {
    setDirection(dir);
    setIndex(newIndex);
  };

  const next = () => goTo((index + 1) % carrosselLivros.length, 1);
  const prev = () =>
    goTo((index - 1 + carrosselLivros.length) % carrosselLivros.length, -1);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % carrosselLivros.length);
      setDirection(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused]);

  const linkTo = `/livros/${livro.slug}`;

  return (
    <div
      className="relative mx-auto w-full max-w-sm md:max-w-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={livro.slug}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Link to={linkTo} className="block">
                <img
                  src={livro.capa}
                  alt={`Capa do livro ${livro.titulo}`}
                  width={livro.capaWidth ?? 512}
                  height={livro.capaHeight ?? 512}
                  loading="eager"
                  className="aspect-square w-full -rotate-2 rounded-2xl object-cover shadow-soft-lg transition-shadow duration-300 hover:shadow-soft-lg"
                />
              </Link>
              <span className="absolute -top-4 -left-4 rotate-[-6deg] rounded-full bg-brand-coral-600 px-4 py-1.5 text-xs font-bold tracking-wide text-white uppercase shadow-brand">
                Lançamento
              </span>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <button
          type="button"
          onClick={prev}
          aria-label="Livro anterior"
          className="absolute top-1/2 -left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink opacity-90 shadow-soft-md transition-all duration-200 hover:scale-110 hover:opacity-100 hover:text-brand-coral-600 md:-left-5"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Próximo livro"
          className="absolute top-1/2 -right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink opacity-90 shadow-soft-md transition-all duration-200 hover:scale-110 hover:opacity-100 hover:text-brand-coral-600 md:-right-5"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-4 flex justify-center gap-1 md:justify-start">
        {carrosselLivros.map((l, i) => (
          <button
            key={l.slug}
            type="button"
            onClick={() => goTo(i, i > index ? 1 : -1)}
            aria-label={`Ver ${l.titulo}`}
            aria-current={i === index}
            className="flex h-6 w-6 items-center justify-center"
          >
            <span
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-6 bg-brand-coral-600"
                  : "w-2 bg-brand-coral-600/25 hover:bg-brand-coral-600/50"
              }`}
            />
          </button>
        ))}
      </div>

      <p className="mt-3 text-center text-sm text-ink-soft md:text-left">
        Já disponível:{" "}
        <Link
          to={`/livros/${livro.slug}`}
          className="font-semibold text-brand-blue-600 underline decoration-2 underline-offset-4"
        >
          {livro.titulo}
        </Link>
      </p>
    </div>
  );
}

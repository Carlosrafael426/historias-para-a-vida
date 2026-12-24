import logo from "../assets/logo.png";
import { SITE_NAME } from "../constants";
import { SOCIAL_LINKS } from "../data/socialLinks";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-brand-blue-50/60">
      <div className="h-1.5 bg-gradient-to-r from-accent-teal via-accent-purple via-50% to-brand-coral-400" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-2">
        <div className="flex items-center gap-4">
          <img
            src={logo}
            alt={SITE_NAME}
            width={560}
            height={305}
            className="h-20 w-auto shrink-0 object-contain"
          />
          <div>
            <span className="font-display text-xl font-bold text-brand-blue-600">
              {SITE_NAME}
            </span>
            <p className="mt-3 max-w-xs text-sm text-ink-soft">
              Histórias que ensinam, emocionam e aproximam famílias através
              da leitura.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-start gap-3 md:justify-end">
          {SOCIAL_LINKS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex items-center justify-center transition-transform duration-200 hover:scale-110"
            >
              <Icon className="h-[2.475rem] w-[2.475rem] rounded-xl shadow-soft-sm" />
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-line text-xs text-ink-soft">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-1.5 px-6 py-5 text-center md:flex-row md:justify-between md:gap-6 md:text-left">
          <p>
            © {year} {SITE_NAME}. Todos os direitos reservados.
          </p>
          <p className="shrink-0 md:text-right">
            Desenvolvido por{" "}
            <a
              href="https://lifesolutionstech.com.br"
              target="_blank"
              rel="noopener"
              className="font-semibold text-brand-blue-600 underline-offset-2 hover:underline"
            >
              LifeSolutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

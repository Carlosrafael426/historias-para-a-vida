import { Mail } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import {
  CONTACT_EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  NAV_ITEMS,
  SITE_NAME,
  TIKTOK_URL,
  YOUTUBE_URL,
} from "../constants";
import { FacebookIcon } from "./FacebookIcon";
import { InstagramIcon } from "./InstagramIcon";
import { TikTokIcon } from "./TikTokIcon";
import { YoutubeIcon } from "./YoutubeIcon";

const SOCIAL_LINKS = [
  { label: "Instagram", href: INSTAGRAM_URL, Icon: InstagramIcon },
  { label: "TikTok", href: TIKTOK_URL, Icon: TikTokIcon },
  { label: "Facebook", href: FACEBOOK_URL, Icon: FacebookIcon },
  { label: "YouTube", href: YOUTUBE_URL, Icon: YoutubeIcon },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-brand-blue-50/60">
      <div className="h-1.5 bg-gradient-to-r from-accent-teal via-accent-purple via-50% to-brand-coral-400" />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div className="flex gap-4">
          <img
            src={logo}
            alt={SITE_NAME}
            width={560}
            height={305}
            className="h-16 w-auto shrink-0"
          />
          <div>
            <span className="font-display text-xl font-bold text-brand-blue-600">
              {SITE_NAME}
            </span>
            <p className="mt-3 max-w-xs text-sm text-ink-soft">
              Histórias que ensinam, emocionam e aproximam famílias através
              da leitura.
            </p>
            <div className="mt-4 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink-soft shadow-soft-sm transition-colors duration-200 hover:text-brand-coral-600"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-wide text-ink uppercase">
            Navegação
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="text-ink-soft transition-colors hover:text-brand-coral-600"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-wide text-ink uppercase">
            Contato
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-soft">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-brand-blue-500" />
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="transition-colors hover:text-brand-coral-600"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 shrink-0 text-brand-blue-500" />
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-brand-coral-600"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line px-6 py-5 text-center text-xs text-ink-soft">
        © {year} {SITE_NAME}. Todos os direitos reservados.
      </div>
    </footer>
  );
}

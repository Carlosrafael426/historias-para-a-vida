import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import { NAV_ITEMS, SITE_NAME } from "../constants";
import { SOCIAL_LINKS } from "../data/socialLinks";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/90 shadow-soft-sm backdrop-blur">
      <div className="h-1.5 bg-gradient-to-r from-brand-blue-400 via-brand-coral-400 via-30% via-accent-mustard via-60% to-accent-teal" />
      <div className="mx-auto grid max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-3">
        <Link
          to="/"
          className="flex items-center gap-2 transition-transform duration-200 hover:scale-105"
          onClick={() => setOpen(false)}
        >
          <img
            src={logo}
            alt={SITE_NAME}
            width={560}
            height={305}
            className="h-12 w-auto md:h-16"
          />
        </Link>

        <nav className="hidden items-center justify-center gap-2 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `rounded-lg px-4 py-2.5 text-base font-semibold transition-all duration-200 hover:scale-105 ${
                  isActive
                    ? "bg-brand-coral-50 text-brand-coral-600 shadow-soft-sm"
                    : "text-ink-soft hover:bg-brand-coral-50/70 hover:text-brand-coral-600 hover:shadow-soft-sm"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 justify-self-end">
          <div className="hidden items-center gap-1 md:flex">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-all duration-200 hover:scale-110 hover:bg-brand-coral-50 hover:text-brand-coral-600"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink transition-colors duration-200 hover:bg-brand-coral-50 hover:text-brand-coral-600 md:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-line/70 bg-cream shadow-soft-md md:hidden"
          >
            <div className="flex flex-col px-6 py-3">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `border-b border-line/60 py-3 text-base font-semibold transition-colors duration-200 last:border-0 ${
                      isActive ? "text-brand-coral-600" : "text-ink-soft"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div className="flex items-center gap-2 border-t border-line/60 px-6 py-4">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-coral-50 text-brand-coral-600 transition-colors duration-200 hover:bg-brand-coral-100"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

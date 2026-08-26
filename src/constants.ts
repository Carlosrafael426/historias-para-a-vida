export const INSTAGRAM_URL = "https://www.instagram.com/izabeldevecchi/";
export const FACEBOOK_URL = "https://facebook.com/izabel.devecchi";
export const TIKTOK_URL = "https://tiktok.com/@izabel.devecchi";
export const YOUTUBE_URL =
  "https://youtube.com/channel/UCasRPIF2PQtUI0jlo0_MDuA";
export const CONTACT_EMAIL = "contato@SUBSTITUIR-EMAIL.com";

export const SITE_NAME = "Histórias para a Vida";
export const SITE_TAGLINE = "Sua Jornada Através da Leitura";
export const BOOK_TITLE = "Zeca Tatu e Sua Roupa Nova";
export const AUTHOR_NAME = "Izabel Devecchi";

export interface NavItem {
  label: string;
  to: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Livros", to: "/livros" },
  { label: "Sobre mim", to: "/sobre-mim" },
  // { label: "Lançamentos", to: "/proximos-lancamentos" }, // Desativado temporariamente, usaremos no futuro
];

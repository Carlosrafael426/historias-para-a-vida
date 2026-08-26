import { Hero } from "../sections/Hero";
// import { ProximosLancamentos } from "../sections/ProximosLancamentos"; // Desativado temporariamente, usaremos no futuro
// import { SobreAutora } from "../sections/SobreAutora"; // Desativado temporariamente, usaremos no futuro
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { SITE_TAGLINE } from "../constants";

export function Home() {
  useDocumentTitle(SITE_TAGLINE);

  return (
    <>
      <Hero />
      {/* <SobreAutora /> */}
      {/* <ProximosLancamentos /> */}
    </>
  );
}

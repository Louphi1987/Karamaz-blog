import "./globals.css";
import Link from "next/link";
import Script from "next/script";
import SiteNav from "../components/SiteNav";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://blog.karamaz.eu";
const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "";
const description = "Blog littéraire premium autour des grandes œuvres et de l’édition indépendante.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Karamaz Blog",
    template: "%s | Karamaz Blog"
  },
  description,
  other: adsenseClient ? { "google-adsense-account": adsenseClient } : {},
  openGraph: {
    title: "Karamaz Blog",
    description,
    url: siteUrl,
    siteName: "Karamaz Blog",
    locale: "fr_FR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Karamaz Blog",
    description
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr-BE">
      <body>
        <a className="skip" href="#contenu">Aller au contenu</a>
        <header>
          <div className="masthead">
            <div className="masthead-inner wrap">
              <Link className="identity" href="/" aria-label="Karamaz, retour à l’accueil">
                <img className="mast-logo" src="/logo-karamaz.png" alt="Karamaz" width="928" height="304" />
                <span className="tagline">Lettres, éditions et stratégie d’auteur</span>
              </Link>
              <a className="platform" href="https://www.karamaz.eu/">La plateforme Karamaz</a>
            </div>
          </div>
          <SiteNav />
        </header>

        {adsenseClient ? (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        ) : null}

        <main id="contenu" tabIndex={-1}>{children}</main>

        <footer className="site-footer">
          <div className="wrap">
            <span>© {new Date().getFullYear()} Karamaz</span>
            <a href="https://www.karamaz.eu/">Karamaz.eu</a>
          </div>
        </footer>
      </body>
    </html>
  );
}

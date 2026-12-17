import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Toaster } from "../components/ui/toaster";
import NotFound from "../components/404";

import appCss from "../styles.css?url";

const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark'||stored==='auto')?stored:'dark';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='auto'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved;}catch(e){}})();`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Phillips Music and Tech | Software and Sound",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        type: "image/png",
        href: "/logo/Logo-V3.png",
      },
      {
        rel: "apple-touch-icon",
        href: "/logo/Logo-V3.png",
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Hamish Phillips",
              alternateName: "Phillips Music and Tech",
              url: "https://phillipsmusictech.co.nz",
              email: "hamish@phillipsmusictech.co.nz",
              jobTitle: "Software Engineer and Music Producer",
              worksFor: {
                "@type": "Organization",
                name: "Phillips Music and Tech",
                url: "https://phillipsmusictech.co.nz",
              },
              knowsAbout: [
                "Software Development",
                "Web Development",
                "Backend Development",
                "Live Sound Engineering",
                "Audio Production",
                "Music Production",
              ],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Wellington",
                addressCountry: "New Zealand",
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased [overflow-wrap:anywhere]">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <Header />
        {children}
        <Footer />
        <Toaster />
        {import.meta.env.DEV && (
          <>
            <TanStackDevtools
              config={{
                position: "bottom-right",
              }}
              plugins={[
                {
                  name: "Tanstack Router",
                  render: <TanStackRouterDevtoolsPanel />,
                },
              ]}
            />
          </>
        )}
        <Scripts />
      </body>
    </html>
  );
}

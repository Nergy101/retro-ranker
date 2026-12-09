import { page } from "fresh";
// import { Context } from "jsr:@fresh/core@2.0.0-beta.4";
import { User } from "../data/frontend/contracts/user.contract.ts";
import { CustomFreshState } from "../interfaces/state.ts";
import { Footer } from "../components/footer.tsx";
import { TopNavbar } from "../islands/navigation/top-navbar.tsx";

export const handler = {
  async GET(ctx: any) {
    return page(ctx);
  },
};

interface AppWrapperProps {
  Component: any;
  state: any;
  req: Request;
}

export default function AppWrapper(props: AppWrapperProps) {
  const { Component, state, req } = props;
  const customState = state as CustomFreshState;

  const seo = customState.seo ?? {};
  const user = customState.user as User | null;

  const url = new URL(req.url);

  const page = (
    <html class="transition-colors" lang="en-US">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="dark light" />
        <meta name="theme-color" id="theme-color" content="#ff9500" />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: dark)"
          content="#13171f"
        />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: light)"
          content="#ff9500"
        />
        {seo.title && <title>{seo.title}</title>}
        {seo.description && (
          <meta name="description" content={seo.description} />
        )}
        {seo.keywords && <meta name="keywords" content={seo.keywords} />}
        {seo.robots && <meta name="robots" content={seo.robots} />}
        {seo.url && <link rel="canonical" href={seo.url} />}
        {seo.image && <meta property="og:image" content={seo.image} />}
        {seo.title && <meta property="og:title" content={seo.title} />}
        {seo.description && (
          <meta property="og:description" content={seo.description} />
        )}
        <meta property="og:type" content="website" />
        {seo.url && <meta property="og:url" content={seo.url} />}
        <meta property="og:site_name" content="Retro Ranker" />
        <meta name="twitter:card" content="summary_large_image" />
        {seo.title && <meta name="twitter:title" content={seo.title} />}
        {seo.description && (
          <meta name="twitter:description" content={seo.description} />
        )}
        {seo.jsonLd && (
          <script
            type="application/ld+json"
            // deno-lint-ignore react-no-danger
            dangerouslySetInnerHTML={{ __html: seo.jsonLd }}
          />
        )}
        {/* Inline theme init to avoid flash of incorrect theme before first paint */}
        <script
          // deno-lint-ignore react-no-danger
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){var prefersDark=globalThis.matchMedia&&globalThis.matchMedia('(prefers-color-scheme: dark)').matches;t=prefersDark?'dark':'light';localStorage.setItem('theme',t);}document.documentElement.setAttribute('data-theme',t);var m=document.getElementById('theme-color');if(m){m.setAttribute('content',t==='dark'?'#13171f':'#ff9500');}}catch(e){}})();",
          }}
        />
        <link rel="stylesheet" href="/pico.pumpkin.min.css" />
        <link rel="stylesheet" href="/styles.css" />
        <link rel="stylesheet" href="/xmas.css" />
        <script defer src="/xmas.js" />
        <script defer src="/scripts/konami.js" />
        <script
          defer
          src="https://umami.nergy.space/script.js"
          data-website-id="34d0e3cb-e9cf-4554-8b1c-27541fb877c0"
          data-domains="retroranker.site"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
      </head>
      <body>
        <TopNavbar
          pathname={url.pathname}
          user={user}
        />
        <main class="main-content">
          <Component />
        </main>
        <Footer />
      </body>
    </html>
  );

  return page;
}

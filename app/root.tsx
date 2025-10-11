import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { useEffect, useState } from "react";

import type { Route } from "./+types/root";
import "./app.css";
import { Footer } from "./components/Footer";
import { Sidebar } from "./components/Sidebar";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="h-screen flex flex-col">
        <div className="flex flex-1 min-h-0">
          <Sidebar />
          <div className="flex-1">
            {children}
          </div>
        </div>
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check for saved theme preference or default to system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle('dark', shouldBeDark);
  }, []);

  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="flex items-center justify-center pt-16 pb-4 bg-light dark:bg-gray-800">
      <div className="flex-1 flex flex-col items-center gap-8 min-h-0 max-w-4xl mx-auto px-4">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold text-primary dark:text-light">{message}</h1>
          <p className="text-xl text-primary dark:text-light">{details}</p>
        </div>
        
        <div className="flex gap-4">
          <a 
            href="/" 
            className="px-6 py-3 bg-accent1 text-white rounded-lg hover:bg-accent1/90 transition-colors duration-200 font-medium"
          >
            Go Home
          </a>
        </div>

        {stack && (
          <div className="w-full max-w-4xl">
            <details className="bg-tertiary dark:bg-accent3 rounded-lg p-4">
              <summary className="cursor-pointer text-primary dark:text-light font-medium mb-2">
                Error Details
              </summary>
              <pre className="w-full p-4 overflow-x-auto bg-light dark:bg-dark rounded text-sm">
                <code className="text-primary dark:text-light">{stack}</code>
              </pre>
            </details>
          </div>
        )}
      </div>
    </main>
  );
}

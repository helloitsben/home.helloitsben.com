import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";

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
  { rel: "stylesheet",
    href: "https://s.helloitsben.com/css/home.helloitsben.css"
  },
  {
    rel: "icon",
    type: "image/x-icon",
    href: "https://s.helloitsben.com/img/favicon.ico"
  },
  {
    rel: "apple-touch-icon",
    sizes: "180x180",
    href: "https://s.helloitsben.com/img/apple-touch-icon.png"
  },
  {
    rel: "icon",
    type: "image/png",
    sizes: "32x32",
    href: "https://s.helloitsben.com/img/favicon-32x32.png"
  },
  {
    rel: "icon",
    type: "image/png",
    sizes: "16x16",
    href: "https://s.helloitsben.com/img/favicon-16x16.png"
  }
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
      <body>
       <header className="navbar">
        <div className="container nav-content">
            <a href="#" className="brand">Hello, it's Ben!</a>
            <nav>
                <a href="#about">About Me</a>
                <a href="#hobbies">Hobbies</a>
                <a href="#contact">Contact</a>
            </nav>
        </div>
    </header>
   <main className="container">
        {children}
    </main>

    <footer className="footer">
        <div className="container">
            <p>&copy; {new Date().getFullYear()} Ben. Built with coffee while cats ran around the office.</p>
        </div>
    </footer>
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
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}

import "./globals.css";
import Menu from "./components/Menu";

export const metadata = {
  title: "Livraria Next.js",
  description: "Livraria online desenvolvida com Next.js App Router",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <header>
          <h1>Livraria Next.js</h1>
          <Menu />
        </header>

        <main>{children}</main>

        <footer>
          © 2025 - Livraria Next.js - Todos os direitos reservados
        </footer>
      </body>
    </html>
  );
}

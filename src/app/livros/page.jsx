import Link from "next/link";

const livros = [
  {
    id: 1,
    titulo: "A Revolução dos Bichos",
    autor: "George Orwell",
    capa: "📘",
  },
  { id: 2, titulo: "1984", autor: "George Orwell", capa: "📕" },
  {
    id: 3,
    titulo: "A Menina que Roubava Livros",
    autor: "Markus Zusak",
    capa: "📗",
  },
];

export default function ListaLivros() {
  return (
    <>
      <h2>Catálogo de Livros</h2>

      <ul>
        {livros.map((livro) => (
          <li key={livro.id} style={{ marginBottom: "10px" }}>
            <Link href={`/livros/${livro.id}`}>
              {livro.capa} {livro.titulo} - {livro.autor}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

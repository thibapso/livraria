import Link from "next/link";

const autores = [
  { id: 1, nome: "George Orwell", foto: "👨‍🦰", livros: 6 },
  { id: 2, nome: "Jane Austen", foto: "👩", livros: 7 },
  { id: 3, nome: "J.R.R. Tolkien", foto: "👴", livros: 12 },
  { id: 4, nome: "Machado de Assis", foto: "👨", livros: 9 },
];

export default function AutoresPage() {
  return (
    <>
      <h2>Autores</h2>

      <ul>
        {autores.map((autor) => (
          <li key={autor.id} style={{ marginBottom: "10px" }}>
            <Link href={`/autores/${autor.id}`}>
              {autor.foto} {autor.nome} ({autor.livros} livros)
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

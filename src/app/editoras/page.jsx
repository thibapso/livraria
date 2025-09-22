import Link from "next/link";

const editoras = [
  { id: 1, nome: "Companhia das Letras", logo: "📚", livros: 42 },
  { id: 2, nome: "Intrínseca", logo: "📖", livros: 35 },
  { id: 3, nome: "Rocco", logo: "📘", livros: 28 },
  { id: 4, nome: "Sextante", logo: "📕", livros: 31 },
  { id: 5, nome: "Record", logo: "📗", livros: 40 },
];

export default function EditorasPage() {
  return (
    <>
      <h2>Editoras</h2>

      <ul>
        {editoras.map((editora) => (
          <li key={editora.id} style={{ marginBottom: "10px" }}>
            <Link href={`/editoras/${editora.id}`}>
              {editora.logo} {editora.nome} ({editora.livros} livros)
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

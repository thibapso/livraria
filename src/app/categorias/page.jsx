import Link from "next/link";

const categorias = [
  { id: 1, nome: "Romance", icone: "❤️", quantidade: 24 },
  { id: 2, nome: "Fantasia", icone: "🧙‍♂️", quantidade: 18 },
  { id: 3, nome: "Suspense", icone: "🔍", quantidade: 15 },
  { id: 4, nome: "Biografia", icone: "👤", quantidade: 12 },
];

export default function CategoriasPage() {
  return (
    <>
      <h2>Categorias</h2>

      <ul>
        {categorias.map((categoria) => (
          <li key={categoria.id} style={{ marginBottom: "10px" }}>
            <Link href={`/categorias/${categoria.id}`}>
              {categoria.icone} {categoria.nome} ({categoria.quantidade} livros)
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

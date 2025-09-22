"use client";
import { useParams } from "next/navigation";
import Link from "next/link";

// Dados simulados de categorias
const categoriasData = {
  1: {
    id: 1,
    nome: "Romance",
    icone: "❤️",
    descricao:
      "Livros que exploram relacionamentos amorosos e emoções humanas.",
    livrosPopulares: [
      { id: 5, titulo: "Orgulho e Preconceito", autor: "Jane Austen" },
    ],
  },
  2: {
    id: 2,
    nome: "Fantasia",
    icone: "🧙‍♂️",
    descricao:
      "Livros que apresentam mundos imaginários, criaturas mágicas e elementos sobrenaturais.",
    livrosPopulares: [
      { id: 1, titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien" },
    ],
  },
  3: {
    id: 3,
    nome: "Suspense",
    icone: "🔍",
    descricao: "Livros que mantêm o leitor em constante tensão e expectativa.",
    livrosPopulares: [
      { id: 11, titulo: "O Código Da Vinci", autor: "Dan Brown" },
    ],
  },
  4: {
    id: 4,
    nome: "Biografia",
    icone: "👤",
    descricao:
      "Livros que narram a história de vida de personalidades importantes.",
    livrosPopulares: [
      { id: 14, titulo: "Steve Jobs", autor: "Walter Isaacson" },
    ],
  },
};

export default function DetalheCategoria() {
  const { id } = useParams();
  const categoria = categoriasData[id];

  if (!categoria) {
    return (
      <div>
        <h2>Categoria não encontrada</h2>
        <p>
          A categoria que você está procurando não existe em nosso catálogo.
        </p>
        <Link href="/categorias">Voltar para a lista de categorias</Link>
      </div>
    );
  }

  return (
    <div>
      <Link href="/categorias">← Voltar para a lista de categorias</Link>

      <div className="card">
        <h2>
          {categoria.nome} {categoria.icone}
        </h2>

        <h3>Sobre esta categoria</h3>
        <p>{categoria.descricao}</p>

        <h3>Livros populares nesta categoria</h3>
        <ul>
          {categoria.livrosPopulares.map((livro) => (
            <li key={livro.id}>
              <Link href={`/livros/${livro.id}`}>
                {livro.titulo} - {livro.autor}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

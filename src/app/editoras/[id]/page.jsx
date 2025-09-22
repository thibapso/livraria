"use client";
import { useParams } from "next/navigation";
import Link from "next/link";

// Dados simulados de editoras
const editorasData = {
  1: {
    id: 1,
    nome: "Companhia das Letras",
    logo: "📚",
    fundacao: "1986",
    sede: "São Paulo, Brasil",
    site: "www.companhiadasletras.com.br",
    descricao:
      "A Companhia das Letras é uma das mais prestigiadas editoras brasileiras, conhecida por seu catálogo diversificado.",
    livrosDestaque: [
      { id: 1, titulo: "A Revolução dos Bichos", autor: "George Orwell" },
      { id: 2, titulo: "1984", autor: "George Orwell" },
      { id: 43, titulo: "Dom Casmurro", autor: "Machado de Assis" },
    ],
  },
  2: {
    id: 2,
    nome: "Intrínseca",
    logo: "📖",
    fundacao: "2003",
    sede: "Rio de Janeiro, Brasil",
    site: "www.intrinseca.com.br",
    descricao:
      "A Intrínseca é uma editora brasileira fundada em 2003 que ganhou destaque com a publicação de best-sellers internacionais.",
    livrosDestaque: [
      { id: 3, titulo: "A Menina que Roubava Livros", autor: "Markus Zusak" },
    ],
  },
  3: {
    id: 3,
    nome: "Rocco",
    logo: "📘",
    fundacao: "1975",
    sede: "Rio de Janeiro, Brasil",
    site: "www.rocco.com.br",
    descricao:
      "A Rocco é uma editora brasileira fundada em 1975 por Paulo Roberto Rocco. Ganhou grande projeção ao publicar a série Harry Potter no Brasil.",
    livrosDestaque: [
      {
        id: 9,
        titulo: "Harry Potter e a Pedra Filosofal",
        autor: "J.K. Rowling",
      },
    ],
  },
};

export default function DetalheEditora() {
  const { id } = useParams();
  const editora = editorasData[id];

  if (!editora) {
    return (
      <div>
        <h2>Editora não encontrada</h2>
        <p>A editora que você está procurando não existe em nosso catálogo.</p>
        <Link href="/editoras">Voltar para a lista de editoras</Link>
      </div>
    );
  }

  return (
    <div>
      <Link href="/editoras">← Voltar para a lista de editoras</Link>

      <div className="card">
        <h2>{editora.nome}</h2>
        <div style={{ fontSize: "4rem", margin: "10px 0" }}>{editora.logo}</div>

        <p>
          <strong>Fundação:</strong> {editora.fundacao}
        </p>
        <p>
          <strong>Sede:</strong> {editora.sede}
        </p>
        <p>
          <strong>Site:</strong> {editora.site}
        </p>

        <h3>Sobre a editora</h3>
        <p>{editora.descricao}</p>

        <h3>Livros em destaque</h3>
        <ul>
          {editora.livrosDestaque.map((livro) => (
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

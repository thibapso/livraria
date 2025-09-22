"use client";
import { useParams } from "next/navigation";
import Link from "next/link";

// Dados simulados de autores
const autoresData = {
  1: {
    id: 1,
    nome: "George Orwell",
    nomeCompleto: "Eric Arthur Blair",
    foto: "👨‍🦰",
    nascimento: "25 de junho de 1903",
    falecimento: "21 de janeiro de 1950",
    nacionalidade: "Britânico",
    biografia:
      "George Orwell, pseudônimo de Eric Arthur Blair, foi um escritor, jornalista e crítico britânico.",
    livros: [
      { id: 1, titulo: "A Revolução dos Bichos", ano: "1945" },
      { id: 2, titulo: "1984", ano: "1949" },
    ],
  },
  2: {
    id: 2,
    nome: "Jane Austen",
    nomeCompleto: "Jane Austen",
    foto: "👩",
    nascimento: "16 de dezembro de 1775",
    falecimento: "18 de julho de 1817",
    nacionalidade: "Britânica",
    biografia:
      "Jane Austen foi uma romancista inglesa. Seus romances são conhecidos por seu humor e ironia.",
    livros: [{ id: 5, titulo: "Orgulho e Preconceito", ano: "1813" }],
  },
  3: {
    id: 3,
    nome: "J.R.R. Tolkien",
    nomeCompleto: "John Ronald Reuel Tolkien",
    foto: "👴",
    nascimento: "3 de janeiro de 1892",
    falecimento: "2 de setembro de 1973",
    nacionalidade: "Britânico",
    biografia:
      "J.R.R. Tolkien foi um escritor, professor universitário e filólogo britânico.",
    livros: [
      { id: 37, titulo: "O Hobbit", ano: "1937" },
      { id: 38, titulo: "O Senhor dos Anéis", ano: "1954" },
    ],
  },
  4: {
    id: 4,
    nome: "Machado de Assis",
    nomeCompleto: "Joaquim Maria Machado de Assis",
    foto: "👨",
    nascimento: "21 de junho de 1839",
    falecimento: "29 de setembro de 1908",
    nacionalidade: "Brasileiro",
    biografia:
      "Machado de Assis foi um escritor brasileiro, considerado um dos maiores nomes da literatura do país.",
    livros: [
      { id: 43, titulo: "Dom Casmurro", ano: "1899" },
      { id: 44, titulo: "Memórias Póstumas de Brás Cubas", ano: "1881" },
    ],
  },
};

export default function DetalheAutor() {
  const { id } = useParams();
  const autor = autoresData[id];

  if (!autor) {
    return (
      <div>
        <h2>Autor não encontrado</h2>
        <p>O autor que você está procurando não existe em nosso catálogo.</p>
        <Link href="/autores">Voltar para a lista de autores</Link>
      </div>
    );
  }

  return (
    <div>
      <Link href="/autores">← Voltar para a lista de autores</Link>

      <div className="card">
        <h2>{autor.nome}</h2>
        <div style={{ fontSize: "4rem", margin: "10px 0" }}>{autor.foto}</div>

        <p>
          <strong>Nome completo:</strong> {autor.nomeCompleto}
        </p>
        <p>
          <strong>Nascimento:</strong> {autor.nascimento}
        </p>
        <p>
          <strong>Falecimento:</strong> {autor.falecimento}
        </p>
        <p>
          <strong>Nacionalidade:</strong> {autor.nacionalidade}
        </p>

        <h3>Biografia</h3>
        <p>{autor.biografia}</p>

        <h3>Obras</h3>
        <ul>
          {autor.livros.map((livro) => (
            <li key={livro.id}>
              <Link href={`/livros/${livro.id}`}>
                {livro.titulo} ({livro.ano})
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

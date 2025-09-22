"use client";
import { useParams } from "next/navigation";
import Link from "next/link";

// Dados simulados de livros
const livrosData = {
  1: {
    id: 1,
    titulo: "A Revolução dos Bichos",
    autor: "George Orwell",
    categoria: "Ficção Política",
    editora: "Companhia das Letras",
    ano: "1945",
    paginas: 152,
    capa: "📘",
    descricao:
      "Uma fábula sobre um grupo de animais que expulsa os humanos da fazenda onde vivem, com o objetivo de criar uma sociedade onde os animais possam ser iguais, livres e felizes.",
    preco: "R$ 39,90",
  },
  2: {
    id: 2,
    titulo: "1984",
    autor: "George Orwell",
    categoria: "Ficção Distópica",
    editora: "Companhia das Letras",
    ano: "1949",
    paginas: 416,
    capa: "📕",
    descricao:
      "Ambientado em um futuro distópico, o romance narra a história de Winston Smith, um funcionário do Ministério da Verdade que reescreve a história para adequá-la à narrativa do Partido.",
    preco: "R$ 45,90",
  },
  3: {
    id: 3,
    titulo: "A Menina que Roubava Livros",
    autor: "Markus Zusak",
    categoria: "Ficção Histórica",
    editora: "Intrínseca",
    ano: "2005",
    paginas: 480,
    capa: "📗",
    descricao:
      "Ambientado na Alemanha nazista, o livro narra a história de Liesel Meminger, uma menina que é mandada para viver com uma família adotiva após a morte de seu irmão.",
    preco: "R$ 49,90",
  },
};

export default function DetalheLivro() {
  const { id } = useParams();
  const livro = livrosData[id];

  if (!livro) {
    return (
      <div>
        <h2>Livro não encontrado</h2>
        <p>O livro que você está procurando não existe em nosso catálogo.</p>
        <Link href="/livros">Voltar para a lista de livros</Link>
      </div>
    );
  }

  return (
    <div>
      <Link href="/livros">← Voltar para a lista de livros</Link>

      <div className="card">
        <h2>{livro.titulo}</h2>
        <div style={{ fontSize: "4rem", margin: "10px 0" }}>{livro.capa}</div>

        <p>
          <strong>Autor:</strong>{" "}
          <Link href={`/autores/${id}`}>{livro.autor}</Link>
        </p>
        <p>
          <strong>Categoria:</strong>{" "}
          <Link href={`/categorias/${id}`}>{livro.categoria}</Link>
        </p>
        <p>
          <strong>Editora:</strong>{" "}
          <Link href={`/editoras/${id}`}>{livro.editora}</Link>
        </p>
        <p>
          <strong>Ano:</strong> {livro.ano}
        </p>
        <p>
          <strong>Páginas:</strong> {livro.paginas}
        </p>
        <p>
          <strong>Preço:</strong> {livro.preco}
        </p>

        <h3>Descrição:</h3>
        <p>{livro.descricao}</p>

        <button>Adicionar ao carrinho</button>
      </div>
    </div>
  );
}

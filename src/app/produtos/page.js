import Link from "next/link";

export default function Produtos() {
  let produtos = [
    { id: 1, nome: "Camisa", preco: 100 },
    { id: 2, nome: "Chuteira", preco: 500 },
  ];

  return (
    <main>
      <h1>Página de Produto</h1>
      {produtos.map((produto) => (
        <Link href={`/produtos/${produto.id}`} key={produto.id}>
          {produto.nome} - R${produto.preco}
        </Link>
      ))}
    </main>
  );
}

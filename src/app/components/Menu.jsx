"use client";
import Link from "next/link";

export default function Menu() {
  return (
    <nav>
      <Link href="/">Home</Link> |<Link href="/livros">Livros</Link> |
      <Link href="/autores">Autores</Link> |
      <Link href="/editoras">Editoras</Link> |
      <Link href="/categorias">Categorias</Link> |
      <Link href="/login">Login</Link> |<Link href="/cadastro">Cadastro</Link>
    </nav>
  );
}

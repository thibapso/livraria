import Link from "next/link";

export default function LoginPage() {
  return (
    <>
      <h2>Login</h2>
      <form>
        <input type="email" placeholder="E-mail" />
        <input type="password" placeholder="Senha" />
        <button type="submit">Entrar</button>
      </form>
      <p>
        <Link href="/cadastro">Ainda não tem conta? Cadastre-se</Link>
      </p>
    </>
  );
}

export default function Contato() {
  return (
    <main>
      <h1>Página de Contato</h1>
      <form>
        <div>
          <label htmlFor="nome">Nome:</label>
          <input type="text" id="nome" />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" />
        </div>
        <button type="submit">Enviar</button>
      </form>
    </main>
  );
}

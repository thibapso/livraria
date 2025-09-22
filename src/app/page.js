export default function Home() {
  return (
    <>
      <h2>Bem-vindo à Livraria</h2>
      <p>Confira nossos livros em destaque!</p>

      <div className="grid">
        <div className="card">
          <h3>📖 O Senhor dos Anéis</h3>
          <p>J.R.R. Tolkien</p>
          <p>Uma jornada épica em um mundo de fantasia.</p>
        </div>

        <div className="card">
          <h3>📖 Dom Casmurro</h3>
          <p>Machado de Assis</p>
          <p>Um clássico da literatura brasileira.</p>
        </div>

        <div className="card">
          <h3>📖 O Código Da Vinci</h3>
          <p>Dan Brown</p>
          <p>Um thriller de mistério e conspiração.</p>
        </div>
      </div>
    </>
  );
}

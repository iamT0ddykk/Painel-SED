import { useState } from "react";
import "./styles/App.css";
import { toast } from "react-toastify";

function App() {
  const [ra, setRa] = useState("");
  const [senha, setSenha] = useState("");

  async function handleSub() {
    if (ra.length <= 14) {
      toast.error("RA muito curto");
      return;
    }
    if (ra.length >= 20) {
      toast.error("RA muito longo");
      return;
    }
    if (senha.length <= 5) {
      toast.error("senha muito curta");
      return;
    }
    if (senha.length >= 20) {
      toast.error("senha muito longa");
      return;
    }
    try {
      await fetch(`${import.meta.env.VITE_API_URL}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ra: ra,
          senha: senha,
        }),
      });
    } catch {
      toast.error("Erro Inesperado");
    }

    toast.error("Digite o seu RA/senha da forma correta");
  }

  return (
    <main className="access-page">
      <section className="access-panel" aria-labelledby="page-title">
        <header className="page-header">
          <a className="brand-lockup" aria-label="Painel SED, início">
            <span className="brand-word">
              Painel<span>SED</span>
            </span>
          </a>
          <p>
            Veja quem esta na sua sala em 2027,{" "}
            <span style={{ color: "#22C55E" }}>
              <b>de graça</b>
            </span>
            .
          </p>
        </header>

        <form className="login-form">
          <span style={{ fontSize: "small", color: "#A1A1AA" }}>
            {" "}
            (adicione o digito no RA){" "}
          </span>
          <label htmlFor="student-id">RA</label>
          <input
            id="student-id"
            name="student-id"
            placeholder="Ex.: 000111222sp"
            autoComplete="username"
            value={ra}
            onChange={(e) => setRa(e.target.value)}
            required={true}
          />

          <label htmlFor="password">Senha</label>
          <div className="password-field">
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Digite sua senha"
              autoComplete="current-password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required={true}
            />
          </div>
        </form>

        <nav className="quick-actions" aria-label="Acesso rápido">
          <button className="green-action" onClick={handleSub}>
            Quem caiu na minha sala?
          </button>
        </nav>

        <footer className="page-footer" id="inicio">
          <p className="legal-copy">
            Este painel é independente e não representa um canal oficial da
            Secretaria Escolar Digital. Para suporte, procure os canais oficiais
            da sua escola.
          </p>
        </footer>
      </section>
    </main>
  );
}

export default App;

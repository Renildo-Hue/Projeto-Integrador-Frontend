import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 20, background: "#eee", marginBottom: 20 }}>
      <Link to="/produtos" style={{ marginRight: 20 }}>Produtos</Link>
      <Link to="/fornecedores" style={{ marginRight: 20 }}>Fornecedores</Link>
      <Link to="/associacao">Associação</Link>
    </nav>
  );
}
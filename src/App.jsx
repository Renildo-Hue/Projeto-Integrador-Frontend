import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Produto from "./pages/Produto";
import Fornecedor from "./pages/Fornecedor";
import Associacao from "./pages/Associacao";

function App() {
  return (
    <Router>
      <nav style={{ padding: 10 }}>
        <Link to="/produtos" style={{ marginRight: 20 }}>Produtos</Link>
        <Link to="/fornecedor" style={{ marginRight: 20 }}>Fornecedor</Link>
        <Link to="/associacao">Associacao</Link>
      </nav>
      <Routes>
        <Route path="/produtos" element={<Produto />} />
        <Route path="/fornecedor" element={<Fornecedor />} />
        <Route path="/associacao" element={<Associacao />} />
      </Routes>
    </Router>
  );
}
export default App;
""

        

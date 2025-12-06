import { useState, useEffect } from "react";
import axios from "axios";

function Associacao() {
  const [produtos, setProdutos] = useState([]);
  const [fornecedores, setFornecedores] = useState([]);
  const [associacoes, setAssociacoes] = useState([]);

  const [produtoId, setProdutoId] = useState("");
  const [fornecedorId, setFornecedorId] = useState("");
  const [mensagem, setMensagem] = useState("");

  const API = "http://localhost:300";

  // Carregar dados ao iniciar
  useEffect(() => {
    const carregarProdutos = async () => {
      try {
        const res = await axios.get(`${API}/produtos`);
        setProdutos(res.data);
      } catch (error) {
        console.error("Erro ao carregar produtos:", error);
        setMensagem("Erro ao carregar produtos.");
      }
    };

    const carregarFornecedores = async () => {
      try {
        const res = await axios.get(`${API}/fornecedores`);
        setFornecedores(res.data);
      } catch (error) {
        console.error("Erro ao carregar fornecedores:", error);
        setMensagem("Erro ao carregar fornecedores.");
      }
    };

    const carregarAssociacoes = async () => {
      try {
        const res = await axios.get(`${API}/associacoes`);
        setAssociacoes(res.data);
      } catch (error) {
        console.error("Erro ao carregar associações:", error);
        setMensagem("Erro ao carregar associações.");
      }
    };

    carregarProdutos();
    carregarFornecedores();
    carregarAssociacoes();
  }, [API]);

  // Criar associação
  const associar = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/associar`, {
        produtoId: Number(produtoId),
        fornecedorId: Number(fornecedorId),
      });
      const res = await axios.get(`${API}/associacoes`);
      setAssociacoes(res.data);
      setMensagem("Associação criada com sucesso!");
      setProdutoId("");
      setFornecedorId("");
    } catch (error) {
      console.error("Erro ao criar associação:", error);
      setMensagem("Erro ao criar associação.");
    }
  };

  // Remover associação
  const desassociar = async (id) => {
    try {
      await axios.delete(`${API}/associacoes/${id}`);
      const res = await axios.get(`${API}/associacoes`);
      setAssociacoes(res.data);
      setMensagem("Associação removida com sucesso!");
    } catch (error) {
      console.error("Erro ao remover associação:", error);
      setMensagem("Erro ao remover associação.");
    }
  };

  return (
    <div>
      <h2>Associação Produto / Fornecedor</h2>

      {mensagem && <p>{mensagem}</p>}

      <form onSubmit={associar}>
        <h3>Criar Nova Associação</h3>

        <select
          value={produtoId}
          onChange={(e) => setProdutoId(e.target.value)}
          required
        >
          <option value="">Selecione um produto</option>
          {produtos.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nome}
            </option>
          ))}
        </select>

        <select
          value={fornecedorId}
          onChange={(e) => setFornecedorId(e.target.value)}
          required
        >
          <option value="">Selecione um fornecedor</option>
          {fornecedores.map((f) => (
            <option key={f.id} value={f.id}>
              {f.nome}
            </option>
          ))}
        </select>

        <button type="submit">Associar</button>
      </form>

      <hr />

      <h3>Associações Existentes</h3>

      {associacoes.length === 0 && <p>Nenhuma associação encontrada.</p>}

      {associacoes.map((a) => (
        <div key={a.id} style={{ marginBottom: "12px" }}>
          Produto: <strong>{a.produtoNome}</strong>
          <br />
          Fornecedor: <strong>{a.fornecedorNome}</strong>
          <br />
          <button onClick={() => desassociar(a.id)}>Desassociar</button>
        </div>
      ))}
    </div>
  );
}

export default Associacao;
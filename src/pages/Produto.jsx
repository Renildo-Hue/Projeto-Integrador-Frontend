import { useState, useEffect } from "react";
import axios from "axios";

function Produto() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [codigoBarras, setCodigoBarras] = useState("");
  const [idEditando, setIdEditando] = useState(null);
  const [mensagem, setMensagem] = useState("");

  const API = "http://localhost:3000/produtos"; // ajuste se sua rota backend for diferente

  // Buscar produtos ao iniciar
  useEffect(() => {
    const carregarProdutos = async () => {
      try {
        const resposta = await axios.get(API);
        setProdutos(resposta.data);
      } catch (error) {
        console.error("Erro ao carregar produtos:", error);
        setMensagem("Erro ao carregar produtos.");
      }
    };

    carregarProdutos();
  }, [API]);

  const limparCampos = () => {
    setNome("");
    setDescricao("");
    setPreco("");
    setCodigoBarras("");
    setIdEditando(null);
  };

  const salvarProduto = async (e) => {
    e.preventDefault();

    const produto = {
      nome,
      descricao,
      preco: parseFloat(preco), // garante que seja número
      codigoBarras,
    };

    try {
      if (idEditando) {
        await axios.put(`${API}/${idEditando}`, produto);
        setMensagem("Produto atualizado com sucesso!");
      } else {
        await axios.post(API, produto);
        setMensagem("Produto cadastrado com sucesso!");
      }
      // recarregar lista
      const resposta = await axios.get(API);
      setProdutos(resposta.data);
      limparCampos();
    } catch (error) {
      console.error("Erro ao salvar produto:", error);
      setMensagem("Erro ao salvar produto.");
    }
  };

  const editarProduto = (p) => {
    setNome(p.nome);
    setDescricao(p.descricao);
    setPreco(p.preco);
    setCodigoBarras(p.codigoBarras);
    setIdEditando(p.id);
  };

  const excluirProduto = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      setMensagem("Produto excluído com sucesso!");
      const resposta = await axios.get(API);
      setProdutos(resposta.data);
    } catch (error) {
      console.error("Erro ao excluir produto:", error);
      setMensagem("Erro ao excluir produto.");
    }
  };

  return (
    <div>
      <h2>CRUD de Produtos</h2>

      {mensagem && <p>{mensagem}</p>}

      <form onSubmit={salvarProduto}>
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Preço"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Código de Barras"
          value={codigoBarras}
          onChange={(e) => setCodigoBarras(e.target.value)}
          required
        />

        <button type="submit">
          {idEditando ? "Atualizar Produto" : "Cadastrar Produto"}
        </button>
      </form>

      <hr />

      <h3>Lista de Produtos</h3>

      {produtos.map((p) => (
        <div key={p.id} style={{ marginBottom: "12px" }}>
          <strong>{p.nome}</strong> – R${p.preco}
          <br />
          {p.descricao}
          <br />
          Código: {p.codigoBarras}
          <br />
          <button onClick={() => editarProduto(p)}>Editar</button>
          <button onClick={() => excluirProduto(p.id)}>Excluir</button>
        </div>
      ))}
    </div>
  );
}

export default Produto;
import { useState, useEffect } from "react";
import axios from "axios";

function Fornecedor() {
  const [fornecedores, setFornecedores] = useState([]);
  const [nome, setNome] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [endereco, setEndereco] = useState("");
  const [contato, setContato] = useState("");
  const [idEditando, setIdEditando] = useState(null);
  const [mensagem, setMensagem] = useState("");

  const API = "http://localhost:300/fornecedores"; // ajuste se necessário

  useEffect(() => {
    const carregarFornecedores = async () => {
      try {
        const resposta = await axios.get(API);
        setFornecedores(resposta.data);
      } catch (error) {
        console.error("Erro ao carregar fornecedores:", error);
        setMensagem("Erro ao carregar fornecedores.");
      }
    };

    carregarFornecedores();
  }, [API]);

  const limparCampos = () => {
    setNome("");
    setCnpj("");
    setEndereco("");
    setContato("");
    setIdEditando(null);
  };

  const salvar = async (e) => {
    e.preventDefault();

    const fornecedor = { nome, cnpj, endereco, contato };

    try {
      if (idEditando) {
        await axios.put(`${API}/${idEditando}`, fornecedor);
        setMensagem("Fornecedor atualizado com sucesso!");
      } else {
        await axios.post(API, fornecedor);
        setMensagem("Fornecedor cadastrado com sucesso!");
      }
      const resposta = await axios.get(API);
      setFornecedores(resposta.data);
      limparCampos();
    } catch (error) {
      console.error("Erro ao salvar fornecedor:", error);
      setMensagem("Erro ao salvar fornecedor.");
    }
  };

  const editar = (f) => {
    setNome(f.nome);
    setCnpj(f.cnpj);
    setEndereco(f.endereco);
    setContato(f.contato);
    setIdEditando(f.id);
  };

  const excluir = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      setMensagem("Fornecedor excluído com sucesso!");
      const resposta = await axios.get(API);
      setFornecedores(resposta.data);
    } catch (error) {
      console.error("Erro ao excluir fornecedor:", error);
      setMensagem("Erro ao excluir fornecedor.");
    }
  };

  return (
    <div>
      <h2>CRUD de Fornecedores</h2>

      {mensagem && <p>{mensagem}</p>}

      <form onSubmit={salvar}>
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="CNPJ"
          value={cnpj}
          onChange={(e) => setCnpj(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Endereço"
          value={endereco}
          onChange={(e) => setEndereco(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Contato"
          value={contato}
          onChange={(e) => setContato(e.target.value)}
          required
        />

        <button type="submit">
          {idEditando ? "Atualizar" : "Cadastrar"}
        </button>
      </form>

      <hr />

      <h3>Lista de Fornecedores</h3>
      {fornecedores.map((f) => (
        <div key={f.id} style={{ marginBottom: "12px" }}>
          <strong>{f.nome}</strong>
          <br />
          CNPJ: {f.cnpj}
          <br />
          Endereço: {f.endereco}
          <br />
          Contato: {f.contato}
          <br />
          <button onClick={() => editar(f)}>Editar</button>
          <button onClick={() => excluir(f.id)}>Excluir</button>
        </div>
      ))}
    </div>
  );
}

export default Fornecedor;
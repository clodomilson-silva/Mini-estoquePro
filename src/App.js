import React, { useState, useEffect } from 'react';
import ProdutoForm from './components/ProdutoForm';
import ProdutoList from './components/ProdutoList';
import { produtoService } from './services/api';
import './App.css';

function App() {
  const [produtos, setProdutos] = useState([]);
  const [produtoEditando, setProdutoEditando] = useState(null);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarProdutos();
  }, []);

  const carregarProdutos = async () => {
    try {
      setLoading(true);
      const response = await produtoService.listarTodos();
      setProdutos(response.data);
    } catch (error) {
      console.error('Erro ao carregar produtos:', error);
      alert('❌ Erro ao carregar produtos! Verifique sua conexão.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    carregarProdutos();
    setProdutoEditando(null);
    setMostrarForm(false);
  };

  const handleEdit = (produto) => {
    setProdutoEditando(produto);
    setMostrarForm(true);
    // Scroll para o topo suavemente
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    const produto = produtos.find(p => p.id === id);
    if (window.confirm(`🗑️ Tem certeza que deseja excluir "${produto?.nome}"?\n\nEsta ação não pode ser desfeita.`)) {
      try {
        await produtoService.deletar(id);
        carregarProdutos();
      } catch (error) {
        console.error('Erro ao excluir produto:', error);
        alert('❌ Erro ao excluir produto! Tente novamente.');
      }
    }
  };

  const handleCancel = () => {
    setProdutoEditando(null);
    setMostrarForm(false);
  };

  const handleNovoProduto = () => {
    setProdutoEditando(null);
    setMostrarForm(true);
    // Scroll para o topo suavemente
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="App">
        <div className="loading">
          <div>⏳ Carregando produtos...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>🏪 Mini Estoque Pro</h1>
        <button 
          className="btn btn-primary" 
          onClick={handleNovoProduto}
          disabled={mostrarForm}
        >
          ➕ Novo Produto
        </button>
      </header>

      <main className="App-main">
        {mostrarForm && (
          <ProdutoForm
            produto={produtoEditando}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        )}

        <ProdutoList
          produtos={produtos}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}

export default App;

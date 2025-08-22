import React, { useState, useEffect } from 'react';
import { produtoService } from '../services/api';

const ProdutoForm = ({ produto, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    preco: '',
    quantidade: ''
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (produto) {
      setFormData({
        nome: produto.nome || '',
        descricao: produto.descricao || '',
        preco: produto.preco || '',
        quantidade: produto.quantidade || ''
      });
    }
  }, [produto]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const dadosProduto = {
        ...formData,
        preco: parseFloat(formData.preco),
        quantidade: parseInt(formData.quantidade) || 0
      };

      if (produto) {
        await produtoService.atualizar(produto.id, dadosProduto);
      } else {
        await produtoService.criar(dadosProduto);
      }
      
      onSave();
      setFormData({ nome: '', descricao: '', preco: '', quantidade: '' });
    } catch (error) {
      console.error('Erro ao salvar produto:', error);
      alert('❌ Erro ao salvar produto! Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="produto-form">
      <h3>
        {produto ? '✏️ Editar Produto' : '➕ Novo Produto'}
      </h3>
      
      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group">
          <label htmlFor="nome">📝 Nome do Produto</label>
          <input
            type="text"
            id="nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            placeholder="Ex: Notebook Dell Inspiron"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="descricao">📄 Descrição</label>
          <textarea
            id="descricao"
            name="descricao"
            value={formData.descricao}
            onChange={handleChange}
            placeholder="Descreva as características do produto..."
            required
            disabled={loading}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="preco">💰 Preço (R$)</label>
            <input
              type="number"
              id="preco"
              name="preco"
              value={formData.preco}
              onChange={handleChange}
              placeholder="0,00"
              step="0.01"
              min="0"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="quantidade">📦 Quantidade em Estoque</label>
            <input
              type="number"
              id="quantidade"
              name="quantidade"
              value={formData.quantidade}
              onChange={handleChange}
              placeholder="0"
              min="0"
              required
              disabled={loading}
            />
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? '⏳ Salvando...' : (produto ? '✅ Atualizar' : '💾 Salvar')}
          </button>
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={onCancel}
            disabled={loading}
          >
            ❌ Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProdutoForm;

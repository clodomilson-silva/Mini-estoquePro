import React from 'react';

const ProdutoList = ({ produtos, onEdit, onDelete }) => {
  const getStatusEstoque = (quantidade) => {
    if (quantidade === 0) return { text: 'Sem estoque', class: 'sem-estoque' };
    if (quantidade <= 5) return { text: 'Estoque baixo', class: 'estoque-baixo' };
    return { text: 'Em estoque', class: 'em-estoque' };
  };

  const calcularEstatisticas = () => {
    const total = produtos.length;
    const semEstoque = produtos.filter(p => p.quantidade === 0).length;
    const estoqueBaixo = produtos.filter(p => p.quantidade > 0 && p.quantidade <= 5).length;
    const emEstoque = produtos.filter(p => p.quantidade > 5).length;
    
    return { total, semEstoque, estoqueBaixo, emEstoque };
  };

  const stats = calcularEstatisticas();

  return (
    <div className="produto-list">
      <div className="list-header">
        <h3>📦 Controle de Estoque</h3>
        <div className="list-stats">
          <div className="stat-item">
            <span>📊 Total: {stats.total}</span>
          </div>
          <div className="stat-item">
            <span>🟢 Em estoque: {stats.emEstoque}</span>
          </div>
          <div className="stat-item">
            <span>🟡 Baixo: {stats.estoqueBaixo}</span>
          </div>
          <div className="stat-item">
            <span>🔴 Sem estoque: {stats.semEstoque}</span>
          </div>
        </div>
      </div>

      {produtos.length === 0 ? (
        <p>🎯 Nenhum produto cadastrado. Clique em "Novo Produto" para começar!</p>
      ) : (
        <table className="produtos-table">
          <thead>
            <tr>
              <th>📝 Nome</th>
              <th>📄 Descrição</th>
              <th>💰 Preço</th>
              <th>📦 Quantidade</th>
              <th>🔄 Status</th>
              <th>⚡ Ações</th>
            </tr>
          </thead>
          <tbody>
            {produtos.map((produto, index) => {
              const status = getStatusEstoque(produto.quantidade);
              return (
                <tr key={produto.id} style={{ animationDelay: `${index * 0.1}s` }}>
                  <td className="col-nome">{produto.nome}</td>
                  <td className="col-descricao">{produto.descricao}</td>
                  <td className="col-preco">R$ {produto.preco.toFixed(2)}</td>
                  <td className="col-quantidade">{produto.quantidade}</td>
                  <td className="col-status">
                    <span className={`status ${status.class}`}>
                      {status.text}
                    </span>
                  </td>
                  <td className="col-acoes">
                    <button 
                      className="btn btn-edit" 
                      onClick={() => onEdit(produto)}
                      title="Editar produto"
                    >
                      ✏️ Editar
                    </button>
                    <button 
                      className="btn btn-delete" 
                      onClick={() => onDelete(produto.id)}
                      title="Excluir produto"
                    >
                      🗑️ Excluir
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ProdutoList;

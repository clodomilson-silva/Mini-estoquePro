import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const produtoService = {
  // Listar todos os produtos
  listarTodos: () => api.get('/produtos'),
  
  // Buscar produto por ID
  buscarPorId: (id) => api.get(`/produtos/${id}`),
  
  // Criar novo produto
  criar: (produto) => api.post('/produtos', produto),
  
  // Atualizar produto
  atualizar: (id, produto) => api.put(`/produtos/${id}`, produto),
  
  // Deletar produto
  deletar: (id) => api.delete(`/produtos/${id}`)
};

export default api;

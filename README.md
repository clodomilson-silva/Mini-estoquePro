# 🏪 Mini Estoque de Produtos

Uma aplicação completa para gerenciamento de estoque de produtos, desenvolvida com React (frontend) e Spring Boot (backend).

## 🚀 Funcionalidades

- ✅ **Listar produtos** - Visualizar todos os produtos cadastrados
- ✅ **Cadastrar produto** - Adicionar novos produtos ao estoque
- ✅ **Editar produto** - Atualizar informações de produtos existentes
- ✅ **Excluir produto** - Remover produtos do estoque
- ✅ **Interface responsiva** - Funciona em desktop e mobile

## 🛠️ Tecnologias Utilizadas

### Frontend
- React 18
- Axios (para requisições HTTP)
- CSS3 (estilização responsiva)

### Backend
- Spring Boot 3
- Spring Data JPA
- H2 Database (banco em memória)
- Maven

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- Java 21
- Maven

## 🏃‍♂️ Como executar

### 1. Backend (API Spring Boot)
```bash
cd produtos-api
./mvnw spring-boot:run
```
A API estará disponível em: http://localhost:8080

### 2. Frontend (React)
```bash
cd produtos-frontend
npm install
npm start
```
A aplicação estará disponível em: http://localhost:3000

## 📊 Endpoints da API

- `GET /api/produtos` - Listar todos os produtos
- `GET /api/produtos/{id}` - Buscar produto por ID
- `POST /api/produtos` - Criar novo produto
- `PUT /api/produtos/{id}` - Atualizar produto
- `DELETE /api/produtos/{id}` - Excluir produto

## 📱 Como usar a aplicação

1. **Visualizar produtos**: A lista de produtos é carregada automaticamente
2. **Adicionar produto**: Clique em "Novo Produto" e preencha o formulário
3. **Editar produto**: Clique em "Editar" na linha do produto desejado
4. **Excluir produto**: Clique em "Excluir" (será solicitada confirmação)

## �� Layout da aplicação

A aplicação possui um design limpo e moderno com:
- Header com título e botão para adicionar produtos
- Formulário de cadastro/edição (quando ativo)
- Tabela responsiva com lista de produtos
- Botões de ação (editar/excluir) para cada produto

## 🔧 Estrutura do projeto

```
produtos-frontend/
├── src/
│   ├── components/
│   │   ├── ProdutoForm.js    # Formulário de produto
│   │   └── ProdutoList.js    # Lista de produtos
│   ├── services/
│   │   └── api.js            # Serviços da API
│   ├── App.js                # Componente principal
│   ├── App.css               # Estilos da aplicação
│   └── index.js              # Ponto de entrada
└── package.json
```

## 💡 Características técnicas

- **Estado gerenciado com React Hooks** (useState, useEffect)
- **Comunicação com API via Axios**
- **CORS configurado** para permitir requisições do React
- **Validação de formulários** com HTML5
- **Confirmação antes de excluir** produtos
- **Tratamento de erros** com alertas para o usuário
- **Loading states** para melhor experiência do usuário

Desenvolvido com dedicação para demonstrar uma aplicação fullstack completa!

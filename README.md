# CRUD em React (Vite)

Projeto de exemplo de um CRUD completo (Create, Read, Update, Delete) utilizando React e `localStorage` para persistência local dos dados.

## Estrutura de Pastas

```text
react-crud/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/
    │   ├── ItemForm.jsx
    │   └── ItemList.jsx
    ├── services/
    │   └── apiService.js
    │   └── storageService.js (DESCONTINUED)
    └── styles/
        └── global.css
```

## Como executar

1. Extraia o arquivo ZIP e acesse a pasta do projeto:
   ```bash
   cd react-crud
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Abra o endereço exibido no terminal (geralmente `http://localhost:5173`).

5. Abra um segundo terminal e iniciar uma das APIs, PHP ou Node

5.1 Pra iniciar a API PHP, digite o comando a seguir e tecle ENTER:
 > php -S localhost:8000 -t api

5.2 Pra iniciar a API Node.js, digite os 2 (dois) comandos a seguir e tecle ENTER:
- para entrar na pasta api-node:
  >  cd api-node

- Para iniciar a API Node.js:
  >  npm run dev

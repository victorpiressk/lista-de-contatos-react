# Lista de contatos React

A Lista de contatos é um projeto desenvolvido em React com TypeScript que permite ao usuário gerenciar seus contatos de forma eficiente, adicionando, editando, removendo e pesquisando contatos.

## 🛠 Tecnologias Utilizadas

- React
- TypeScript
- Redux Toolkit (gerenciamento de estado)
- React Router (navegação entre páginas)
- Styled Components (estilização modular)
- react-imask (máscara para input de telefone)

## 💻 Como usar via Fork

### 1. Fork do repositório

Clique no botão Fork no GitHub para criar uma cópia do repositório na sua conta.

### 2. Clonar seu fork localmente
```
https://github.com/<seu-usuario>/lista-de-contatos-react.git
cd lista-de-contatos-react
```

### 3. Instalar dependências
```sh
npm install
```

### 4. Rodar o projeto em desenvolvimento
```sh
npm start
```

### 5. Acessar o projeto

Abra http://localhost:3000 no navegador.

## 💡 Funcionalidades

- Adicionar novos contatos com nome completo, e-mail e telefone.
- Editar contatos existentes diretamente na lista.
- Remover contatos com apenas um clique.
- Pesquisar contatos por nome, e-mail ou telefone.
- Input de telefone com máscara (99) 99999-9999 usando react-imask.
- Design responsivo para desktop, tablet e mobile.

## 🎨 Estilização

- Layout centralizado com grid e flexbox.
- Inputs e botões com feedback visual (hover/focus).
- Harmonização de cores e tipografia para uma interface limpa.
- Layout responsivo, adaptando-se a diferentes tamanhos de tela.
- Uso de Styled Components para modularidade e manutenção do código.

## 📁 Estrutura de Componentes

- **App.tsx** – container principal que gerencia o roteamento e integra o Redux.
- **pages/HomeList.tsx** – página inicial que exibe a lista de contatos.
- **pages/Register.tsx** – página para adicionar novos contatos.
- **components/ContactItem/** – componente que exibe cada contato individualmente com opções de editar e remover.
- **components/ContactList/** – componente que organiza e renderiza todos os contatos filtrados.
- **components/HeaderList/** – cabeçalho da lista de contatos com busca e contagem.
- **components/SideBar/** – barra lateral com navegação entre páginas.
- **store/** – Redux store e slices (``contacts.ts`` e ``filter.ts``).
- **models/Contact.ts** – modelo TypeScript do contato.
- **globalStyles.ts** – estilos globais e constantes de cores/breakpoints.

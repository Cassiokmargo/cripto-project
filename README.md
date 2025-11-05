# 💰 Cripto Project

Uma aplicação web moderna desenvolvida em React com TypeScript para visualização de informações sobre criptomoedas em tempo real. O projeto consome dados da API CoinGecko para exibir preços, valores de mercado, volumes e variações percentuais das principais criptomoedas.

## 📋 Índice

- [Funcionalidades](#-funcionalidades)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Como Executar](#-como-executar)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Rotas da Aplicação](#-rotas-da-aplicação)
- [API Utilizada](#-api-utilizada)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [Desenvolvimento](#-desenvolvimento)

## ✨ Funcionalidades

- **Listagem de Criptomoedas**: Visualize as principais criptomoedas ordenadas por capitalização de mercado
- **Busca de Criptomoedas**: Pesquise por qualquer criptomoeda através de um campo de busca
- **Detalhes da Criptomoeda**: Acesse informações detalhadas sobre cada moeda, incluindo:
  - Preço atual em USD
  - Capitalização de mercado
  - Volume de negociação 24h
  - Variação percentual nas últimas 24 horas
- **Paginação Infinita**: Carregue mais criptomoedas com o botão "Carregar mais"
- **Design Responsivo**: Interface adaptável para diferentes tamanhos de tela
- **Navegação Intuitiva**: Sistema de rotas com React Router
- **Tratamento de Erros**: Página 404 para rotas não encontradas

## 🛠 Tecnologias Utilizadas

### Dependências Principais

- **React** ^19.1.1 - Biblioteca JavaScript para construção de interfaces
- **React DOM** ^19.1.1 - Renderização do React para a web
- **React Router DOM** ^7.9.5 - Roteamento para aplicações React
- **TypeScript** ~5.9.3 - Superset do JavaScript com tipagem estática
- **React Icons** ^5.5.0 - Biblioteca de ícones populares
- **LocalForage** ^1.10.0 - Biblioteca para armazenamento local
- **Match Sorter** ^8.1.0 - Utilitário para ordenação e busca
- **Sort By** ^1.2.0 - Função auxiliar para ordenação

### Ferramentas de Desenvolvimento

- **Vite** ^7.1.7 - Build tool e servidor de desenvolvimento ultrarrápido
- **ESLint** ^9.36.0 - Linter para JavaScript/TypeScript
- **TypeScript ESLint** ^8.45.0 - Configuração do ESLint para TypeScript
- **@vitejs/plugin-react** ^5.0.4 - Plugin do Vite para React

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

- **Node.js** (versão 16 ou superior)
- **npm** ou **yarn** (gerenciador de pacotes)

## 🚀 Instalação

1. Clone o repositório:

```bash
git clone <url-do-repositório>
```

2. Entre no diretório do projeto:

```bash
cd cripto-project
```

3. Instale as dependências:

```bash
npm install
```

## ▶️ Como Executar

### Modo Desenvolvimento

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173` (ou outra porta indicada pelo Vite).

### Build para Produção

Para criar uma versão otimizada para produção:

```bash
npm run build
```

Os arquivos de produção serão gerados na pasta `dist/`.

### Preview da Build

Para visualizar a versão de produção localmente:

```bash
npm run preview
```

### Linter

Para verificar problemas de código:

```bash
npm run lint
```

## 📁 Estrutura do Projeto

```
cripto-project/
├── public/                 # Arquivos estáticos públicos
│   └── vite.svg
├── src/
│   ├── assets/            # Imagens e outros recursos
│   │   └── logo.svg
│   ├── components/        # Componentes reutilizáveis
│   │   ├── Header/        # Componente do cabeçalho
│   │   │   ├── header.module.css
│   │   │   └── index.tsx
│   │   └── layout/        # Layout principal da aplicação
│   │       └── index.tsx
│   ├── pages/             # Páginas da aplicação
│   │   ├── home/          # Página inicial com lista de criptomoedas
│   │   │   ├── home.module.css
│   │   │   └── index.tsx
│   │   ├── detail/        # Página de detalhes da criptomoeda
│   │   │   ├── detail.module.css
│   │   │   └── index.tsx
│   │   └── notfound/      # Página 404
│   │       └── index.tsx
│   ├── App.tsx            # Componente principal
│   ├── App.css            # Estilos globais do App
│   ├── index.css          # Estilos globais
│   ├── main.tsx           # Ponto de entrada da aplicação
│   └── routes.tsx         # Configuração de rotas
├── .gitignore
├── eslint.config.js       # Configuração do ESLint
├── index.html             # HTML principal
├── package.json           # Dependências e scripts
├── package-lock.json      # Lock file das dependências
├── README.md              # Este arquivo
├── tsconfig.json          # Configuração do TypeScript
├── tsconfig.app.json      # Configuração do TypeScript para a aplicação
├── tsconfig.node.json     # Configuração do TypeScript para Node
└── vite.config.ts         # Configuração do Vite
```

## 🗺 Rotas da Aplicação

- **/** - Página inicial com a listagem de criptomoedas
- **/detail/:cripto** - Página de detalhes de uma criptomoeda específica
  - Exemplo: `/detail/bitcoin`, `/detail/ethereum`
- **\*** - Página 404 para rotas não encontradas

## 🔌 API Utilizada

O projeto utiliza a **CoinGecko API** para obter dados sobre criptomoedas:

- **Base URL**: `https://api.coingecko.com/api/v3`
- **Endpoint de Listagem**: `/coins/markets` - Retorna as principais criptomoedas ordenadas por capitalização de mercado
- **Endpoint de Detalhes**: `/coins/{id}` - Retorna informações detalhadas de uma criptomoeda específica

### Parâmetros Utilizados

- `vs_currency=usd` - Moeda de referência (USD)
- `order=market_cap_desc` - Ordenação por capitalização de mercado (decrescente)
- `per_page=10` - Quantidade de resultados por página
- `page={offset}` - Número da página para paginação

## 📝 Scripts Disponíveis

| Script            | Descrição                                           |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento                |
| `npm run build`   | Cria a build de produção                            |
| `npm run preview` | Visualiza a build de produção localmente            |
| `npm run lint`    | Executa o linter para verificar problemas de código |

## 💻 Desenvolvimento

### Tipos e Interfaces

O projeto utiliza TypeScript com interfaces bem definidas:

- `CoinProps`: Interface principal para dados de criptomoedas
- `ApiCoin`: Interface para dados recebidos da API CoinGecko

### Formatação de Dados

Os valores monetários são formatados usando `Intl.NumberFormat`:

- Preços: Formato de moeda USD padrão
- Valores de mercado e volumes: Formato compacto (ex: $1.2B)

### Estilização

O projeto utiliza **CSS Modules** para estilização, garantindo escopo isolado para cada componente e evitando conflitos de classes.

### Estado da Aplicação

- Gerenciamento de estado local com React Hooks (`useState`, `useEffect`)
- Navegação com React Router (`useNavigate`, `useParams`)

## 🔮 Possíveis Melhorias Futuras

- [ ] Implementar cache de dados com LocalForage
- [ ] Adicionar gráficos de histórico de preços
- [ ] Implementar favoritos para criptomoedas
- [ ] Adicionar suporte a múltiplas moedas (EUR, BRL, etc.)
- [ ] Implementar testes unitários e de integração
- [ ] Adicionar modo escuro/claro
- [ ] Implementar notificações de preços
- [ ] Adicionar filtros e ordenação na tabela
- [ ] Implementar internacionalização (i18n)

## 📄 Licença

Este projeto é privado e foi desenvolvido para fins educacionais.

## 👨‍💻 Autor

Desenvolvido como parte do curso de React com TypeScript.

---

**Nota**: Este projeto consome a API pública do CoinGecko. Certifique-se de respeitar os limites de taxa da API em produção.

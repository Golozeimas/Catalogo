# Catálogo de Produtos

![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?logo=axios&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

## Sobre o projeto

Aplicação front-end de catálogo de produtos desenvolvida com React e TypeScript, utilizando a API pública [DummyJSON](https://dummyjson.com/docs/products) como fonte de dados.

O projeto explora o consumo de APIs REST, gerenciamento de estado com Hooks, renderização condicional, paginação no cliente e tratamento de requisições assíncronas. A interface apresenta os produtos em cards responsivos e fornece feedback visual durante o carregamento, em caso de sucesso ou quando ocorre uma falha.

## Funcionalidades

- Consumo de produtos de uma API REST com Axios.
- Exibição de imagem, título e preço de cada produto.
- Paginação local com 10 produtos por página.
- Navegação entre páginas com indicação da página atual e bloqueio dos botões nos limites.
- Indicador de carregamento animado (spinner).
- Notificações de sucesso e erro com React Hot Toast.
- Tratamento de erros com mensagem e opção de tentar novamente.
- Layout responsivo com CSS Grid e media queries.
- Recursos básicos de acessibilidade: texto alternativo nas imagens, identificação da navegação e anúncios de estado.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
| --- | --- |
| React | Construção da interface, componentes e gerenciamento de estado. |
| TypeScript | Tipagem dos dados e verificação estática do código. |
| Vite | Ambiente de desenvolvimento e geração do build. |
| Axios | Requisições HTTP para a API de produtos. |
| React Hot Toast | Notificações de sucesso e erro. |
| CSS3 | Estilização, responsividade e animações. |
| Oxlint | Análise estática e lint do código. |

## Estrutura do projeto

```text
Catalogo/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── ProductCard.tsx
│   │   ├── ProductCard.css
│   │   ├── Spinner.tsx
│   │   └── Spinner.css
│   ├── types/
│   │   └── Product.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── pnpm-lock.yaml
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── .oxlintrc.json
├── vite.config.ts
└── README.md
```

### Responsabilidades dos arquivos em `src`

| Arquivo | Responsabilidade |
| --- | --- |
| [main.tsx](src/main.tsx) | Inicializa a aplicação React com `createRoot` e `StrictMode`. |
| [App.tsx](src/App.tsx) | Renderiza o catálogo e configura o componente global `Toaster`. |
| [ProductCard.tsx](src/components/ProductCard.tsx) | Concentra a busca de produtos, estados da requisição, paginação, tratamento de erros e renderização dos cards. |
| [ProductCard.css](src/components/ProductCard.css) | Define o grid responsivo, os cards, a interface de erro e os controles de paginação. |
| [Spinner.tsx](src/components/Spinner.tsx) | Componente reutilizável de feedback durante o carregamento. |
| [Spinner.css](src/components/Spinner.css) | Estilização e animação do spinner. |
| [Product.tsx](src/types/Product.tsx) | Interface TypeScript que descreve os dados de um produto. |
| [index.css](src/index.css) | Reset de estilos e configurações visuais globais. |

## Integração com a API

A aplicação realiza uma requisição GET por meio do Axios:

```http
GET https://dummyjson.com/products?limit=0&delay=2000
```

- `limit=0`: solicita todos os produtos em uma única requisição.
- `delay=2000`: solicita um atraso de 2 segundos na resposta, permitindo visualizar o estado de carregamento.

A lista retornada em `response.data.products` é armazenada no estado `products`. O catálogo utiliza a seguinte interface:

```typescript
interface Product {
    id: number
    title: string
    price: number
    category: string
    thumbnail: string
}
```

Os dados são demonstrativos. O preço é exibido com o prefixo `R$` e duas casas decimais, sem conversão cambial. A categoria faz parte da tipagem, mas ainda não é utilizada como filtro ou exibida na interface.

## Fluxo da aplicação

```mermaid
flowchart TD
    A[Inicialização do React] --> B[ProductCard]
    B --> C[useEffect: requisição Axios]
    C --> D[DummyJSON]
    D --> E{Resultado}
    E -->|Sucesso| F[Armazena os produtos e notifica]
    E -->|Falha| G[Exibe erro e notifica]
    F --> H[Paginação local com slice]
    H --> I[Renderiza os cards]
    G --> J[Tentar novamente]
    J --> C
```

Durante a requisição, o estado `loading` controla a exibição do componente `Spinner`. Em caso de erro, a interface apresenta a mensagem recebida e permite iniciar uma nova tentativa.

### Gerenciamento de estado

O componente `ProductCard` utiliza `useState` para controlar os seguintes estados:

| Estado | Finalidade |
| --- | --- |
| `products` | Lista de produtos retornada pela API. |
| `loading` | Indica se uma requisição está em andamento. |
| `error` | Armazena a mensagem de erro, quando houver. |
| `retryCount` | Dispara uma nova requisição pelo `useEffect` após uma tentativa manual. |
| `page` | Controla a página atual do catálogo. |

### Paginação

A paginação é realizada no front-end, sem novas chamadas à API ao trocar de página. A lista é dividida em grupos de 10 produtos utilizando `slice()`:

```typescript
const itemsPerPage = 10
const totalPages = Math.max(1, Math.ceil(products.length / itemsPerPage))
const startIndex = (page - 1) * itemsPerPage
const endIndex = startIndex + itemsPerPage
const paginatedProducts = products.slice(startIndex, endIndex)
```

### Responsividade

O CSS Grid adapta a quantidade de colunas conforme a largura da tela:

| Largura da tela | Colunas |
| --- | ---: |
| Acima de 1024 px | 4 |
| De 769 a 1024 px | 3 |
| De 481 a 768 px | 2 |
| Até 480 px | 1 |

## Como executar localmente

### Pré-requisitos

- Git.
- Node.js em uma versão compatível com a versão do Vite declarada no projeto.
- npm ou pnpm.
- Conexão com a internet para instalar as dependências e acessar a API.

```bash
git clone https://github.com/Golozeimas/Catalogo.git
cd Catalogo
npm ci
npm run dev
```

Abra o endereço informado pelo Vite no terminal (normalmente `http://localhost:5173`).

Caso prefira pnpm, utilize `pnpm install` e `pnpm dev` em vez dos comandos npm. Não é necessário configurar variáveis de ambiente ou credenciais para consumir o endpoint atual.

### Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Executa a compilação TypeScript e gera o build de produção em `dist/`. |
| `npm run lint` | Analisa o código com Oxlint. |
| `npm run preview` | Visualiza localmente o build de produção após sua geração. |

## Possíveis melhorias

As funcionalidades abaixo são sugestões para evolução do projeto, não recursos já implementados:

- Busca de produtos por título.
- Filtros por categoria e faixa de preço.
- Ordenação por nome ou preço.
- Estado vazio para quando não houver produtos.
- Paginação no servidor para grandes catálogos.
- Separação das requisições em um serviço ou Hook personalizado.
- Testes automatizados dos componentes e do fluxo de requisição.

## Autor

Desenvolvido por [João Matheus Ramos Araújo](https://github.com/Golozeimas).

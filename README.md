# Catálogo de Produtos

![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?logo=axios&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

## Sobre o projeto

Aplicação front-end de catálogo de produtos desenvolvida com React e TypeScript, utilizando a API pública [DummyJSON](https://dummyjson.com/docs/products) como fonte de dados.

O projeto explora o consumo de APIs REST, gerenciamento de estado com Hooks, renderização condicional, busca com debounce, filtros por categoria, paginação no cliente e tratamento de requisições assíncronas. A interface apresenta os produtos em cards responsivos e fornece feedback visual durante o carregamento, em caso de sucesso, erro ou ausência de resultados. O código é organizado por responsabilidades, separando páginas, componentes, Hooks personalizados, serviços e tipos.

## Funcionalidades

- Consumo de produtos de uma API REST com Axios.
- Exibição de imagem, título e preço de cada produto.
- Busca por título com `includes()`, sem distinção entre maiúsculas e minúsculas, e debounce de 400 ms.
- Campo de busca com botão para limpar o texto.
- Filtro por categoria com opções únicas, extraídas dos produtos com `Set` e ordenadas alfabeticamente.
- Aplicação combinada da busca por título e do filtro por categoria.
- Contagem de produtos encontrados quando há filtros ativos e mensagem quando não há resultados.
- Paginação local com 10 produtos por página, aplicada após a filtragem.
- Retorno à primeira página quando a busca processada ou a categoria é alterada.
- Navegação entre páginas com indicação da página atual e bloqueio dos botões nos limites.
- Indicador de carregamento animado (spinner).
- Notificações de sucesso e erro com React Hot Toast.
- Tratamento de erros com mensagem e opção de tentar novamente.
- Layout responsivo com CSS Grid e media queries.
- Recursos básicos de acessibilidade: texto alternativo nas imagens, identificação da navegação, dos filtros e dos campos de busca, além de anúncios de carregamento e erro.
- Separação de responsabilidades com componentes reutilizáveis, Hooks personalizados e serviço de integração com a API.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
| --- | --- |
| React | Construção da interface, componentes e gerenciamento de estado com Hooks personalizados. |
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
│   │   ├── CategoryFilter.tsx
│   │   ├── CategoryFilter.css
│   │   ├── ErrorState.tsx
│   │   ├── ErrorState.css
│   │   ├── Pagination.tsx
│   │   ├── Pagination.css
│   │   ├── ProductCard.tsx
│   │   ├── ProductCard.css
│   │   ├── SearchBar.tsx
│   │   ├── SearchBar.css
│   │   ├── Spinner.tsx
│   │   └── Spinner.css
│   ├── hooks/
│   │   ├── useDebounce.ts
│   │   ├── usePagination.ts
│   │   └── useProducts.ts
│   ├── pages/
│   │   ├── CatalogPage.tsx
│   │   └── CatalogPage.css
│   ├── services/
│   │   └── productService.ts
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
| [App.tsx](src/App.tsx) | Renderiza a `CatalogPage` e configura o componente global `Toaster`. |
| [CatalogPage.tsx](src/pages/CatalogPage.tsx) | Coordena o catálogo, a busca, os filtros, a paginação e os estados da interface. |
| [CatalogPage.css](src/pages/CatalogPage.css) | Define o layout dos filtros, o grid responsivo, a contagem de resultados e o estado vazio. |
| [ProductCard.tsx](src/components/ProductCard.tsx) | Renderiza individualmente a imagem, o título e o preço de um produto recebido por props. |
| [ProductCard.css](src/components/ProductCard.css) | Define a aparência e os efeitos visuais dos cards. |
| [SearchBar.tsx](src/components/SearchBar.tsx) | Campo controlado de busca por título com botão para limpar o texto. |
| [SearchBar.css](src/components/SearchBar.css) | Estilização do campo de busca, ícone e botão de limpeza. |
| [CategoryFilter.tsx](src/components/CategoryFilter.tsx) | Seletor controlado de categorias com formatação dos nomes e opção para exibir todas. |
| [CategoryFilter.css](src/components/CategoryFilter.css) | Estilização do seletor de categorias. |
| [Pagination.tsx](src/components/Pagination.tsx) | Controles de navegação e indicação da página atual e do total de páginas. |
| [Pagination.css](src/components/Pagination.css) | Estilização dos controles de paginação. |
| [ErrorState.tsx](src/components/ErrorState.tsx) | Exibe a mensagem de erro e disponibiliza a ação de tentar novamente. |
| [ErrorState.css](src/components/ErrorState.css) | Estilização da interface de erro. |
| [useProducts.ts](src/hooks/useProducts.ts) | Gerencia o carregamento, os produtos, os erros, as notificações e as novas tentativas. |
| [useDebounce.ts](src/hooks/useDebounce.ts) | Hook genérico que atrasa a atualização de um valor e cancela temporizadores anteriores. |
| [usePagination.ts](src/hooks/usePagination.ts) | Hook genérico que calcula as páginas e os itens paginados, controla a navegação e reinicia a página quando a chave dos filtros muda. |
| [productService.ts](src/services/productService.ts) | Centraliza a requisição HTTP com Axios e retorna a lista tipada de produtos. |
| [Spinner.tsx](src/components/Spinner.tsx) | Componente reutilizável de feedback durante o carregamento. |
| [Spinner.css](src/components/Spinner.css) | Estilização e animação do spinner. |
| [Product.tsx](src/types/Product.tsx) | Interface TypeScript que descreve os dados de um produto. |
| [index.css](src/index.css) | Reset de estilos e configurações visuais globais. |

## Integração com a API

O serviço `productService.ts` realiza uma requisição GET por meio do Axios:

```http
GET https://dummyjson.com/products?limit=0&delay=2000
```

- `limit=0`: solicita todos os produtos em uma única requisição.
- `delay=2000`: solicita um atraso de 2 segundos na resposta, permitindo visualizar o estado de carregamento.

A função `fetchProducts()` retorna a lista tipada de `response.data.products`, que é armazenada no estado `products` pelo Hook `useProducts`. O catálogo utiliza a seguinte interface:

```typescript
interface Product {
    id: number
    title: string
    price: number
    category: string
    thumbnail: string
}
```

Os dados são demonstrativos. O preço é exibido com o prefixo `R$` e duas casas decimais, sem conversão cambial. A categoria é utilizada para gerar as opções do filtro e restringir os produtos exibidos.

## Fluxo da aplicação

```mermaid
flowchart TD
    A[Inicialização do React] --> B[CatalogPage]
    B --> C[useProducts: carregamento e requisição]
    C --> D[productService: Axios]
    D --> E[DummyJSON]
    E --> F{Resultado}
    F -->|Sucesso| G[Armazena os produtos e notifica]
    F -->|Falha| H[ErrorState e notificação]
    H --> I[Tentar novamente]
    I --> C
    G --> J[Busca com useDebounce e filtro por categoria]
    J --> K[usePagination: paginação local]
    K --> L{Existem resultados?}
    L -->|Sim| M[Renderiza ProductCard]
    L -->|Não| N[Exibe estado vazio]
```

Durante a requisição, o estado `loading` controla a exibição do componente `Spinner`. Em caso de erro, o componente `ErrorState` apresenta a mensagem recebida e permite iniciar uma nova tentativa. Após o carregamento, a `CatalogPage` coordena a busca, a filtragem e a paginação, mantendo os componentes de interface separados da lógica de obtenção dos dados.

### Gerenciamento de estado

A aplicação utiliza `useState` em `CatalogPage` e nos Hooks personalizados para controlar os seguintes estados:

| Estado | Finalidade |
| --- | --- |
| `products` | Lista de produtos retornada pela API. |
| `loading` | Indica se uma requisição está em andamento. |
| `error` | Armazena a mensagem de erro, quando houver. |
| `retryCount` | Dispara uma nova requisição pelo `useEffect` após uma tentativa manual. |
| `search` | Armazena o texto digitado no campo de busca. |
| `selectedCategory` | Armazena a categoria selecionada ou uma string vazia para todas as categorias. |
| `debouncedValue` | Mantém o valor da busca atualizado após o intervalo de debounce. |
| `state` | Armazena a página e a chave dos filtros no Hook `usePagination`, permitindo derivar a página atual e reiniciá-la quando os filtros mudam. |

### Busca e filtros

A busca é realizada no front-end com `includes()` e `toLowerCase()`. O Hook `useDebounce` aguarda 400 ms após alterações no texto (sem espaços nas extremidades), evitando recalcular a busca a cada tecla digitada. As categorias disponíveis são extraídas dos próprios produtos com `Set` e ordenadas com `sort()`.

```typescript
const debouncedSearch = useDebounce(search.trim(), 400)

const categories = Array.from(
  new Set(products.map((item) => item.category))
).sort()

const filteredProducts = products.filter((item) => {
  const matchesCategory =
    selectedCategory === "" || item.category === selectedCategory
  const matchesSearch =
    debouncedSearch === "" ||
    item.title.toLowerCase().includes(debouncedSearch.toLowerCase())

  return matchesCategory && matchesSearch
})
```

Os filtros funcionam em conjunto. Quando há filtros ativos, a interface informa a quantidade total de produtos encontrados. Caso nenhum produto corresponda aos critérios, é exibido um estado vazio.

### Paginação

A paginação é realizada no front-end pelo Hook genérico `usePagination`, sem novas chamadas à API ao trocar de página. A lista filtrada é dividida em grupos de 10 produtos utilizando `slice()`:

```typescript
const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage))
const startIndex = (page - 1) * itemsPerPage
const endIndex = startIndex + itemsPerPage
const paginatedItems = items.slice(startIndex, endIndex)
```

O Hook recebe a lista filtrada, a quantidade de itens por página e uma chave composta pela busca processada e pela categoria selecionada. Quando essa chave muda, a página atual volta para 1. A navegação é limitada à primeira e à última página.

### Responsividade

O CSS Grid adapta a quantidade de colunas conforme a largura da tela. Em telas de até 768 px, os campos de busca e categoria também passam a ser organizados verticalmente:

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

## Autor

Desenvolvido por [João Matheus Ramos Araújo](https://github.com/Golozeimas).

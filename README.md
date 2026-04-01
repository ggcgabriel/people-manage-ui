# People Manage UI

Frontend para gerenciamento de pessoas (CRUD) construido com Vue 3, TypeScript, Vuetify 4 e TanStack Query.

## Requisitos

- Node.js >= 20
- API (ver [API]([API_GUIDE.md](https://github.com/ggcgabriel/people-manage-api)))

## Setup

```bash
# Instalar dependencias
npm install

# Copiar variaveis de ambiente
cp .env.example .env
```

O arquivo `.env` define a URL da API:

```
VITE_API_URL=http://localhost:3000
```

## Rodar

```bash
# Desenvolvimento
npm run dev

# Build de producao
npm run build

# Preview do build
npm run preview
```

## Testes

```bash
# Rodar em modo watch
npm test

# Rodar uma vez (CI)
npm run test:run
```

## Estrutura

```
src/
├── components/       # Componentes reutilizaveis (PersonTable, PersonFormDialog, ConfirmDialog)
├── composables/      # Composables (usePersons, usePersonForm, useSnackbar)
├── helpers/          # API client (fetch wrapper com error handling)
├── router/           # Configuracao do Vue Router
├── services/         # Service layer (personService)
├── types/            # Interfaces TypeScript (Person, PersonFormData, etc.)
├── utils/            # Utilitarios (CPF, formatters)
└── views/            # Views/paginas (HomeView, PersonDetailView)
```

## Stack

- [Vue 3](https://vuejs.org/) com Composition API e `<script setup>`
- [TypeScript](https://www.typescriptlang.org/) com strict mode
- [Vuetify 4](https://vuetifyjs.com/) para componentes UI
- [TanStack Vue Query](https://tanstack.com/query) para gerenciamento de estado do servidor
- [Vue Router](https://router.vuejs.org/) para roteamento
- [Maska](https://beholdr.github.io/maska/) para mascaras de input (CPF, telefone)
- [Vitest](https://vitest.dev/) + [Vue Test Utils](https://test-utils.vuejs.org/) para testes
- [Vite](https://vite.dev/) como build tool

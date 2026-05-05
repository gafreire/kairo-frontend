# Kairo Frontend

Frontend do projeto Kairo, desenvolvido em React + Vite + TypeScript com Styled Components.

## Requisitos

Antes de começar, você precisa ter instalado:

- **Node.js** >= 20
- **pnpm** (gerenciador de pacotes)
- **Git**

### Instalar pnpm (se ainda não tiver)

```bash
npm install -g pnpm
```

---

## Clonar o projeto

```bash
git clone <URL_DO_REPO>
cd kairo-frontend
```

---

## Instalar dependências

```bash
pnpm install
```

Se o pnpm pedir para aprovar builds:

```bash
pnpm approve-builds
```

---

## Configuração do ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
VITE_API_URL=http://localhost:3333
```

---

## Rodar em desenvolvimento

```bash
pnpm dev
```

Acessa em `http://localhost:5173`

---

## Scripts disponíveis

- `pnpm dev` – sobe o servidor de desenvolvimento
- `pnpm build` – gera o build de produção
- `pnpm preview` – visualiza o build localmente
- `pnpm test` – roda os testes com Vitest
- `pnpm test:ui` – abre a UI do Vitest
- `pnpm storybook` – sobe o Storybook na porta 6006
- `pnpm build-storybook` – gera o build do Storybook

---

## Problemas comuns

### 1. Porta 5173 em uso

```bash
pnpm dev --port 3000
```

### 2. Erro de CORS com o backend

Verifica se o backend está rodando na porta 3333 e se o `.env.local` está correto.

---

Se der qualquer erro na instalação, tira um print do terminal e manda no grupo.
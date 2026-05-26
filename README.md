# Attus — Gerenciamento de Usuários

> Avaliação técnica para vaga de Front-End Developer.
> Sistema de listagem e gerenciamento de usuários construído com **Angular 21**, **Angular Material**, **Signals** e **RxJS**.

---

## 🚀 Tecnologias utilizadas

| Tecnologia | Versão | Papel |
|---|---|---|
| Angular | 21 | Framework principal |
| Angular Material | 21 | Componentes UI |
| Signals | (nativo Angular 17+) | Gerenciamento de estado reativo |
| RxJS | 7.8 | Programação reativa / operadores |
| Vitest | 4 | Testes unitários |

---

## 📁 Estrutura do projeto

```
src/
├── app/
│   ├── core/
│   │   ├── services/
│   │   │   └── user.service.ts          # Serviço com dados mockados + RxJS
│   │   └── validators/
│   │       └── form-validators.ts       # Validadores de CPF, telefone e e-mail
│   ├── features/
│   │   └── users/
│   │       ├── models/
│   │       │   └── user.model.ts        # Interface User e tipos
│   │       └── components/
│   │           ├── user-list/           # Tela de listagem principal
│   │           └── user-form-modal/     # Modal de cadastro/edição
│   ├── app.ts                           # Componente raiz
│   └── app.config.ts                   # Configuração global (providers)
├── test-setup.ts                        # Setup do ambiente de testes
└── styles.css                          # Estilos globais
```

---

## ⚙️ Instalação

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd attus

# 2. Instale as dependências
npm install
```

---

## ▶️ Execução

```bash
# Inicia o servidor de desenvolvimento
npm start

# Acesse em: http://localhost:4200
```

---

## 🧪 Testes

```bash
# Executa todos os testes
npm test

# Executa com relatório de cobertura
npm run test:coverage
```

> A cobertura mínima configurada é **60%** de linhas, funções, branches e statements.

---

## ✅ Funcionalidades implementadas

### Listagem de Usuários
- ✅ Cards com nome, e-mail e botão de editar
- ✅ Filtro por nome/e-mail com **debounce de 300ms**
- ✅ Estado de **loading** durante carregamento
- ✅ Estado de **erro** com botão de retry
- ✅ Estado de **lista vazia**
- ✅ Dados mockados via array estático no serviço
- ✅ **Paginação** (diferencial)

### Modal de Cadastro/Edição
- ✅ Formulário reativo com validação por campo
- ✅ Campos: e-mail, nome, CPF, telefone, tipo de telefone
- ✅ **Validação de formato**: e-mail (regex), CPF (algoritmo oficial), telefone (regex)
- ✅ Mensagens de erro por campo
- ✅ Botão SALVAR desabilitado enquanto formulário inválido
- ✅ Modo edição com preenchimento automático
- ✅ Máscara nos campos CPF e telefone

### Requisitos Técnicos
- ✅ **Componentes standalone** (sem NgModule)
- ✅ **RxJS operators** além de map e tap: `debounceTime`, `switchMap`, `catchError`, `combineLatest`, `distinctUntilChanged`, `startWith`
- ✅ **Subscriptions sem memory leak** via `takeUntilDestroyed(destroyRef)`
- ✅ **Signals** para estado local dos componentes
- ✅ **Cobertura de testes >60%** com Vitest

---

## 🔬 Operadores RxJS em uso real

| Operador | Arquivo | Propósito |
|---|---|---|
| `debounceTime(300)` | `user-list.ts` | Aguarda 300ms após o usuário parar de digitar |
| `switchMap` | `user-list.ts` | Cancela a busca anterior ao iniciar nova |
| `catchError` | `user-list.ts` | Captura erros sem quebrar o stream |
| `combineLatest` | `user-list.ts` | Combina busca + refresh em um único stream |
| `distinctUntilChanged` | `user-list.ts` | Evita buscas repetidas com mesmo valor |
| `startWith` | `user-list.ts` | Emite valor inicial ao montar o componente |
| `delay` | `user.service.ts` | Simula latência da API |
| `BehaviorSubject` | `user.service.ts` | Estado reativo da lista de usuários |
| `finalize` | `user-form-modal.ts` | Desativa spinner após operação (sucesso ou erro) |

---

## 📝 Arquivos de teste

| Arquivo | O que testa |
|---|---|
| `user.service.spec.ts` | CRUD, busca, erros, Signals |
| `form-validators.spec.ts` | CPF (algoritmo), telefone, e-mail |
| `user-form-modal.spec.ts` | Formulário, validações, máscaras, modos |
| `user-list.spec.ts` | Renderização, busca, modal, paginação, erro |

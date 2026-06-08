# GitHub Search

Aplicação web para busca de perfis do GitHub pelo nome de usuário. Ao pesquisar, exibe o avatar, nome e data de criação da conta do usuário encontrado.

## Demonstração

1. Digite um nome de usuário do GitHub no campo de busca
2. Clique em **Buscar**
3. O perfil do usuário será exibido com foto, nome e data de criação da conta

## Tecnologias

- HTML5, CSS3 e JavaScript (ES Modules)
- [Octokit](https://github.com/octokit/octokit.js) v5 — cliente oficial da API do GitHub
- GitHub REST API

## Estrutura do projeto

```
github-search/
├── index.html        # Página principal
├── script.js         # Lógica da aplicação
├── style.css         # Estilização
├── config.example.js # Modelo de configuração do token de acesso
├── config.js         # Configuração do token de acesso (não versionado)
└── package.json      # Dependências do projeto
```

## Pré-requisitos

- Navegador moderno com suporte a ES Modules
- Token de acesso pessoal do GitHub (Personal Access Token)

## Configuração do Token de Acesso

A aplicação utiliza a API do GitHub autenticada, o que aumenta o limite de requisições de **60 para 5.000 por hora**.

### Como gerar um token

1. Acesse [github.com/settings/tokens](https://github.com/settings/tokens)
2. Clique em **Generate new token (classic)**
3. Dê um nome descritivo ao token (ex: `github-search-app`)
4. Selecione a permissão `public_repo` (ou deixe sem permissões para acesso somente leitura de perfis públicos)
5. Clique em **Generate token**
6. Copie o token gerado (ele só aparece uma vez)

### Como configurar o token

Copie o arquivo `config.example.js` para `config.js` e substitua o valor de `ACCESS_TOKEN` pelo seu token:

```bash
cp config.example.js config.js
```

```js
export const ENV = {
    ACCESS_TOKEN: 'seu_token_aqui'
};
```

> **Atenção:** Nunca compartilhe seu token publicamente nem o envie para repositórios públicos. O `config.js` já está listado no `.gitignore` — mantenha-o assim e nunca remova essa entrada.

## Como executar

Não é necessário servidor ou processo de build. Basta abrir o arquivo `index.html` diretamente no navegador:

```bash
# Opção 1 — abrir direto pelo terminal
open index.html

# Opção 2 — usando a extensão Live Server do VS Code
# Clique com o botão direito em index.html > "Open with Live Server"
```

## Instalação das dependências (opcional)

As dependências são carregadas via CDN em tempo de execução. O `package.json` lista as bibliotecas para referência local, mas a instalação não é obrigatória para rodar a aplicação.

Caso queira instalar localmente:

```bash
npm install
```

## Como funciona

```
Usuário digita o username
        ↓
Clique em "Buscar"
        ↓
Spinner de carregamento é exibido
        ↓
Requisição para GET /users/{username} via Octokit
        ↓
Resposta da API do GitHub
        ↓
Exibe avatar, nome e data de criação da conta
```

O arquivo `script.js` inicializa o cliente Octokit com o token do `config.js`, escuta o clique no botão de busca e faz a requisição à API. Os dados retornados (`avatar_url`, `name`, `created_at`) são inseridos diretamente no DOM.

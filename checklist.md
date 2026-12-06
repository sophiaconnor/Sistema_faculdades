# Checklist de tarefas: Campus Hub

Marque com `[x]` o que já foi feito. Atualize o arquivo no próprio commit em que terminar uma tarefa.

Apresentação: **09/12/2026 (13:30)**

---

## Pessoa 1: Backend base (`backend/`)

- [x] Criar estrutura de pastas e `package.json`
- [x] Instalar o Express
- [x] Escrever `conteudos.json` (18 itens, com `instituicao` UFC/UECE/IFCE)
- [x] `server.js` e `app.js` (JSON, rotas sob `/api`, erro 404 em JSON)
- [x] Servir a pasta `frontend/` pelo Express
- [x] Rota `GET /api/conteudos` (lista)
- [x] Filtros por `tipo` e `instituicao`
- [x] Busca por texto (`busca`)
- [x] Rota `GET /api/conteudos/encerrando`
- [x] Rota `GET /api/conteudos/:id` (detalhe)
- [x] Tratamento de erros nas rotas de conteúdos
- [x] Documentar as rotas de conteúdos no `docs/api-contrato.md`
- [x] Criar `.gitignore` na raiz (`node_modules/` e `.env`)

---

## Pessoa 2: Backend de salvos, prazos e usuário (`backend/`)

- [ ] `salvos.service.js`: guardar salvos por visitante (em memória, com um `Map`)
- [ ] Ler o cabeçalho `x-visitante-id` nas rotas de salvos
- [ ] `GET /api/salvos`
- [ ] `POST /api/salvos/:conteudoId`
- [ ] `DELETE /api/salvos/:conteudoId`
- [ ] `GET /api/prazos?semana=AAAA-MM-DD` (itens da semana, para o calendário)
- [ ] `GET /api/usuarios/me` (perfil fixo: Ronald Richards)
- [ ] Registrar as rotas novas no `app.js`
- [ ] Tratamento de erros nas rotas novas (formato `{ "erro": "..." }`)
- [x] Preencher as seções "em definição" do `docs/api-contrato.md` (salvos, prazos, usuário)
- [ ] Testar todas as rotas pelo navegador ou PowerShell

---

## Pessoa 3: Frontend, tela Início (`frontend/`)

- [ ] `js/api.js`: funções de chamada ao backend e ID do visitante (combinar com a pessoa 4)
- [ ] `js/utils.js`: "faltam X dias" e formatação de datas
- [ ] `js/componentes.js`: função `criarCard(item)`
- [ ] `index.html`: estrutura da tela Início
- [ ] Barra de busca
- [ ] Chips de tipo: Tudo, Bolsas, Eventos, Notícias
- [ ] Chips de faculdade: Todas, UFC, UECE, IFCE
- [ ] Seção "Encerrando em breve"
- [ ] Seção "Últimas do Campus"
- [ ] `js/inicio.js`: juntar tipo + faculdade + busca na mesma chamada
- [ ] Botão de salvar nos cards
- [ ] Mensagens de erro e de lista vazia ("Nenhum resultado encontrado")

---

## Pessoa 4: Frontend, Prazos e Salvos (`frontend/`)

- [ ] `prazos.html`: estrutura da tela
- [ ] Calendário da semana
- [ ] Listas "Esta semana" e "Próximos prazos"
- [ ] `js/prazos.js`: buscar e mostrar os itens
- [ ] `salvos.html`: estrutura da tela
- [ ] `js/salvos.js`: listar os salvos e permitir remover
- [ ] Estilos específicos em `css/telas.css`
- [ ] Mensagens de erro e de lista vazia

---

## Pessoa 5: Estilo, Perfil, publicação e README (`frontend/` e raiz)

- [ ] `css/global.css`: cores, fonte, largura de celular
- [ ] Barra de navegação inferior (Início, Rede, Prazos, Salvos, Perfil)
- [ ] `perfil.html` e `js/perfil.js` (nome, e-mail e lista de opções)
- [ ] Aviso "Perfil de demonstração" na tela
- [ ] Tema escuro (guardado no `localStorage`)
- [ ] Deploy de teste (GitHub + serviço de hospedagem)
- [ ] Deploy final e link enviado aos amigos
- [ ] `README.md` curto (o que é, como rodar, link, equipe)

---

## Todas

- [ ] Tratamento de erros na própria parte, seguindo o `api-contrato.md`
- [ ] commits frequentes
- [ ] `git pull` antes de começar a trabalhar
- [ ] Teste final de todas as telas antes da apresentação

---

## Decisões já tomadas

- Site **sem login**; perfil fixo de demonstração
- Filtro de faculdade (UFC, UECE, IFCE) além dos chips de tipo
- Aba "Rede" **fora do escopo**
- Salvos guardados por ID de visitante (sem conta)
- Lista vazia **não é erro**: a API devolve `[]` e o front mostra a mensagem
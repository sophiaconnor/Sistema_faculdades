# Contrato da API

Este documento é o combinado entre backend e frontend. Se algo mudar na API, **atualize aqui e avise o grupo**.

- Todas as rotas começam com `/api`.
- As respostas são sempre JSON.
- Local: `http://localhost:3000`

---

## Formato de um item (Conteúdo)

```json
{
  "id": 1,
  "tipo": "bolsa",
  "instituicao": "UFC",
  "titulo": "Edital PIBIC 2026: Inscrições Abertas",
  "descricao": "Bolsas de iniciação científica para estudantes de graduação.",
  "categoria": "Pesquisa",
  "remunerada": true,
  "data": "2026-12-08",
  "horario": "23:59",
  "local": null,
  "link": null
}
```

| Campo | Tipo | Valores / observações |
|---|---|---|
| `id` | número | Único para cada item |
| `tipo` | texto | `bolsa`, `evento`, `noticia` ou `projeto` |
| `instituicao` | texto | `UFC`, `UECE` ou `IFCE` |
| `titulo`, `descricao`, `categoria` | texto | Usados no card, no detalhe e na busca |
| `remunerada` | verdadeiro/falso | Mostra "Remunerada" no card |
| `data` | texto `AAAA-MM-DD` | Prazo final (bolsa/projeto), dia do evento (evento) ou dia da publicação (notícia) |
| `horario` | texto `HH:MM` | Horário relacionado à data |
| `local` | texto ou `null` | `null` quando não se aplica |
| `link` | texto ou `null` | Página oficial ou edital, quando existir |

---

## Conteúdos

### `GET /api/conteudos`

Lista os itens. Todos os parâmetros são opcionais e podem ser combinados.

| Parâmetro | Exemplo | O que faz |
|---|---|---|
| `tipo` | `?tipo=bolsa` | Só itens desse tipo |
| `instituicao` | `?instituicao=UECE` | Só itens dessa instituição (não diferencia maiúsculas) |
| `busca` | `?busca=extensao` | Procura no título, descrição e categoria (ignora acentos e maiúsculas) |

Exemplo combinado: `/api/conteudos?tipo=bolsa&instituicao=UFC&busca=pesquisa`

**Resposta:** lista de itens. Se nada for encontrado, devolve lista vazia `[]` (não é erro).

### `GET /api/conteudos/encerrando`

Bolsas e projetos com prazo entre hoje e os próximos dias, do mais próximo ao mais distante.

| Parâmetro | Padrão | O que faz |
|---|---|---|
| `dias` | `7` | Quantos dias à frente considerar |
| `instituicao` | todas | Filtra por instituição |

Exemplo: `/api/conteudos/encerrando?dias=10&instituicao=IFCE`

**Resposta:** lista de itens (pode ser `[]`).

### `GET /api/conteudos/:id`

Detalhe de um item.

Exemplo: `/api/conteudos/3`

**Resposta:** um único item.
**Erros:** `400` se o id não for número, `404` se não existir.

---

## Salvos

O site não tem login. Cada visitante é identificado por um **ID de visitante**: um texto aleatório que o navegador gera uma vez (sugestão: `crypto.randomUUID()`), guarda no `localStorage` e envia em **todas** as chamadas de salvos no cabeçalho `x-visitante-id`.

- O backend aceita qualquer texto não vazio como ID.
- Cada visitante enxerga só os próprios salvos.
- Os salvos ficam na memória do servidor: se o servidor for reiniciado, todos são apagados. Para a demonstração, isso é aceitável.
- Qualquer tipo de conteúdo pode ser salvo (bolsa, evento, notícia ou projeto).

Exemplo de chamada no frontend:

```js
fetch('/api/salvos', { headers: { 'x-visitante-id': idDoVisitante } });
```

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/salvos` | Lista os itens salvos do visitante |
| POST | `/api/salvos/:conteudoId` | Salva um item |
| DELETE | `/api/salvos/:conteudoId` | Remove dos salvos |

### `GET /api/salvos`

**Envia:** cabeçalho `x-visitante-id`.

**Resposta `200`:** lista de itens completos, no formato de Conteúdo, na ordem em que foram salvos. Se o visitante não salvou nada, devolve `[]` (não é erro).

```json
[
  {
    "id": 3,
    "tipo": "bolsa",
    "instituicao": "IFCE",
    "titulo": "Bolsas de Extensão: Edital Aberto",
    "descricao": "Vagas para estudantes participarem de projetos de extensão junto à comunidade.",
    "categoria": "Extensão",
    "remunerada": true,
    "data": "2026-12-09",
    "horario": "17:00",
    "local": null,
    "link": null
  }
]
```

**Erros:** `400` se faltar o cabeçalho `x-visitante-id`.

### `POST /api/salvos/:conteudoId`

Salva um item para o visitante.

Exemplo: `POST /api/salvos/3`

**Envia:** cabeçalho `x-visitante-id`. Não precisa de corpo.

**Resposta `201`:** o item salvo, no formato de Conteúdo (igual ao exemplo acima, mas um único objeto, sem a lista).

Se o item **já estava salvo**, não é erro: responde `200` com o mesmo item, sem duplicar.

**Erros:**

- `400` se faltar o cabeçalho `x-visitante-id` ou se `conteudoId` não for número.
- `404` se não existir conteúdo com esse id.

### `DELETE /api/salvos/:conteudoId`

Remove um item dos salvos do visitante.

Exemplo: `DELETE /api/salvos/3`

**Envia:** cabeçalho `x-visitante-id`.

**Resposta `200`:**

```json
{ "mensagem": "Removido dos salvos" }
```

Se o item não estava salvo, também responde `200` (o resultado final é o mesmo: ele não está nos salvos). O frontend pode, depois de remover, chamar `GET /api/salvos` de novo ou tirar o card da tela.

**Erros:** `400` se faltar o cabeçalho `x-visitante-id` ou se `conteudoId` não for número.

---

## Prazos

### `GET /api/prazos`

Itens da semana indicada, para o calendário da tela Prazos.

| Parâmetro | Exemplo | O que faz |
|---|---|---|
| `semana` | `?semana=2026-12-01` | Uma data qualquer (`AAAA-MM-DD`). O backend usa a semana dessa data, de **domingo a sábado** |

Regras do parâmetro `semana`:

- É **opcional**. Se não for enviado, ou vier vazio (`?semana=`), usa a **semana atual**.
- Qualquer dia da semana serve: `?semana=2026-12-01` (terça) e `?semana=2026-11-29` (domingo) dão o mesmo resultado. Para navegar no calendário, o frontend só soma ou subtrai 7 dias da data.
- Se vier preenchido com algo que não é uma data válida (`?semana=banana`, `?semana=2026-13-45`), responde `400`.

O que entra na resposta:

- Itens do tipo `bolsa`, `projeto` e `evento` cuja `data` cai entre `inicio` e `fim` (os dois dias incluídos).
- **Notícias ficam de fora**, porque a `data` de uma notícia é o dia da publicação, não um prazo. Elas continuam aparecendo em `/api/conteudos`.
- Os itens vêm ordenados por `data` e, no mesmo dia, por `horario`.

**Resposta `200`:** um objeto com o intervalo da semana e a lista de itens.

| Campo | Tipo | O que é |
|---|---|---|
| `inicio` | texto `AAAA-MM-DD` | Domingo da semana |
| `fim` | texto `AAAA-MM-DD` | Sábado da semana |
| `itens` | lista | Itens no formato de Conteúdo (pode ser `[]`) |

Exemplo: `/api/prazos?semana=2026-12-09` (lista resumida: a resposta real traz todos os itens dessa semana)

```json
{
  "inicio": "2026-12-06",
  "fim": "2026-12-12",
  "itens": [
    {
      "id": 3,
      "tipo": "bolsa",
      "instituicao": "IFCE",
      "titulo": "Bolsas de Extensão: Edital Aberto",
      "descricao": "Vagas para estudantes participarem de projetos de extensão junto à comunidade.",
      "categoria": "Extensão",
      "remunerada": true,
      "data": "2026-12-09",
      "horario": "17:00",
      "local": null,
      "link": null
    },
    {
      "id": 2,
      "tipo": "bolsa",
      "instituicao": "UECE",
      "titulo": "Bolsas de Iniciação Científica 2027",
      "descricao": "Seleção de bolsistas para projetos de pesquisa dos grupos cadastrados na pró-reitoria.",
      "categoria": "Pesquisa",
      "remunerada": true,
      "data": "2026-12-10",
      "horario": "18:00",
      "local": null,
      "link": null
    }
  ]
}
```

Semana sem nenhum item (não é erro), exemplo `/api/prazos?semana=2026-12-01`:

```json
{ "inicio": "2026-11-29", "fim": "2026-12-05", "itens": [] }
```

**Erros:** `400` se `semana` vier preenchida com uma data inválida.

```json
{ "erro": "Data inválida. Use AAAA-MM-DD" }
```

> **Dica para a tela:** a seção "Esta semana" usa `itens` da semana atual. Para "Próximos prazos", o frontend pode chamar a mesma rota com a data da semana seguinte, ou usar `GET /api/conteudos/encerrando`.

---

## Usuário

O site não tem login. O perfil é **fixo, de demonstração**, e igual para todo mundo. A tela deve mostrar o aviso "Perfil de demonstração".

### `GET /api/usuarios/me`

**Envia:** nada.

**Resposta `200`:**

```json
{
  "nome": "Ronald Richards",
  "email": "ronald@alu.ufc.br",
  "curso": "Sistemas de Informação"
}
```

| Campo | Tipo | Observações |
|---|---|---|
| `nome` | texto | Aparece no topo da tela de Perfil |
| `email` | texto | Aparece abaixo do nome |
| `curso` | texto | Curso fictício, só para a demonstração |

**Erros:** só o `500`, caso algo inesperado aconteça.

---

## Regra de erros

Quando algo der errado, a API responde com o status HTTP adequado e um JSON neste formato:

```json
{ "erro": "mensagem curta explicando o problema" }
```

| Status | Quando |
|---|---|
| `400` | Pedido inválido (ex.: id que não é número, falta do cabeçalho `x-visitante-id`, `semana` que não é uma data válida) |
| `404` | Item ou rota não encontrada |
| `500` | Erro inesperado no servidor |

**No backend:** toda rota usa `try/catch` e responde nesse formato.

**No frontend:** se a chamada falhar, mostrar uma mensagem na tela ("Não foi possível carregar. Tente novamente."). Se a lista vier vazia, mostrar "Nenhum resultado encontrado".

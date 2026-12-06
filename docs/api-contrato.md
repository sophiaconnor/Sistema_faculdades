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

## Salvos (em definição, pessoa 2)

Cada visitante é identificado por um ID guardado no navegador e enviado no cabeçalho `x-visitante-id`.

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/salvos` | Lista os itens salvos do visitante |
| POST | `/api/salvos/:conteudoId` | Salva um item |
| DELETE | `/api/salvos/:conteudoId` | Remove dos salvos |

## Prazos (em definição, pessoa 2)

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/prazos?semana=2026-12-01` | Itens cuja `data` cai na semana indicada, para o calendário |

## Usuário (em definição, pessoa 2)

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/usuarios/me` | Perfil fixo de demonstração (nome, e-mail, curso) |

> Estas três seções são o plano. Quem implementar deve confirmar ou ajustar aqui, com exemplos de resposta.

---

## Regra de erros

Quando algo der errado, a API responde com o status HTTP adequado e um JSON neste formato:

```json
{ "erro": "mensagem curta explicando o problema" }
```

| Status | Quando |
|---|---|
| `400` | Pedido inválido (ex.: id que não é número) |
| `404` | Item ou rota não encontrada |
| `500` | Erro inesperado no servidor |

**No backend:** toda rota usa `try/catch` e responde nesse formato.

**No frontend:** se a chamada falhar, mostrar uma mensagem na tela ("Não foi possível carregar. Tente novamente."). Se a lista vier vazia, mostrar "Nenhum resultado encontrado".
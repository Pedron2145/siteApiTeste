# Projeto: Site com FastAPI + Frontend estático

Resumo
- Pequena aplicação FastAPI que serve uma página estática e expõe uma API para receber requisições de nome e email.
- Frontend está em `frontend/` (templates e static). Backend no arquivo `api.py`.

Arquitetura geral
- Rota `/` (GET): retorna o HTML de `frontend/templates/index.html`.
- Rota `/api` (POST): aceita JSON com os campos `name` e `email` e retorna confirmação.
- Arquivos estáticos servidos em `/static`.

Modelo de dados
- Pydantic model `Requisicao` (em `api.py`):
  - `name: str`
  - `email: str`

Como a API funciona
- Endpoint: `POST /api`
  - Content-Type: `application/json`
  - Body example:

```json
{ "name": "João", "email": "joao@example.com" }
```

- Resposta (exemplo):

```json
{
  "status": "success",
  "message": "Requisição João recebida com sucesso!",
  "dados": {
    "name": "João",
    "email": "joao@example.com"
  }
}
```

- O backend simplesmente recebe os dados, imprime no console e devolve um JSON de confirmação.

Exemplos de requisição
- curl:

```bash
curl -X POST http://127.0.0.1:8002/api \
  -H "Content-Type: application/json" \
  -d '{"name":"Maria","email":"maria@example.com"}'
```

- Fetch (exemplo similar ao `frontend/static/envio.js`):

```js
fetch('/api', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Ana', email: 'ana@example.com' })
})
  .then(r => r.json())
  .then(console.log)
  .catch(console.error)
```

Servindo o projeto localmente
- Usando o virtualenv do projeto (recomendado):

```bash
# criar venv (se não existir)
python -m venv venv
# ativar
source venv/bin/activate  # Linux / macOS
# instalar dependências (exemplo mínimo)
pip install fastapi uvicorn jinja2
# iniciar o servidor (exemplo usando a venv localizada no workspace)
/site/venv/bin/python -m uvicorn api:app --reload --port 8002
```

Notas importantes / Troubleshooting
- Se ao acessar `/` você vir "Internal Server Error":
  - Pode ser incompatibilidade entre `jinja2` e as versões de `fastapi`/`starlette`.
  - No desenvolvimento deste projeto, foi aplicada uma solução alternativa em `api.py` que usa Jinja2 diretamente (`Environment` + `FileSystemLoader`) em vez de `fastapi.templating.Jinja2Templates` para evitar conflito de cache/compatibilidade.
  - Para diagnosticar versões instaladas execute:

```bash
python -c "import jinja2, fastapi, starlette; print('jinja2', jinja2.__version__); print('fastapi', fastapi.__version__); print('starlette', starlette.__version__)"
```

Estrutura de arquivos (resumo)
- `api.py` — app FastAPI, endpoints e montagem de static files
- `frontend/templates/index.html` — template principal
- `frontend/static/` — `app.js`, `envio.js`, `styles.css`



## Visão Geral
Aplicação simples que serve um frontend estático (HTML/CSS/JS) e uma API mínima em FastAPI para receber requisições com `name` e `email`.

Estrutura principal:
- `api.py` — aplicação FastAPI (endpoints e configuração)
- `frontend/templates/index.html` — template principal
- `frontend/static/` — scripts e estilos

## Requisitos
- Python 3.11+ (o ambiente de desenvolvimento usa 3.14)
- `venv` para isolar dependências
- Dependências estão listadas em `requirements.txt`.

## Instalação e execução local
1. Clone o repositório:

```bash
git clone <repo-url>
cd site
```

2. Crie e ative o ambiente virtual:

```bash
python -m venv venv
source venv/bin/activate  # Linux/macOS
```

3. Instale dependências:

```bash
pip install -r requirements.txt
```

4. Execute a aplicação:

```bash
# a porta pode ser ajustada conforme necessário
python -m uvicorn api:app --reload --port 8002
```

5. Acesse `http://127.0.0.1:8002/` no navegador.

## Endpoints da API
### GET /
- Descrição: retorna a página HTML principal (`index.html`).
- Resposta: `200 OK` com HTML.

### POST /api
- Descrição: recebe um JSON com `name` e `email`.
- Headers: `Content-Type: application/json`
- Body (exemplo):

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

## Fluxo do Frontend
- `frontend/templates/index.html` carrega os scripts:
  - `/static/app.js` controla a abertura/fechamento do modal
  - `/static/envio.js` faz o `fetch('/api', { method: 'POST', ... })`
- O formulário usa `requisicaoForm` com campos `name` e `email`.

## Checklist de PR
- Código formatado (use `black`/`ruff` se desejar)
- Testes manuais do fluxo principal (abrir página, enviar formulário)
- Atualizar `requirements.txt` se adicionar dependências

## Troubleshooting
- Internal Server Error ao renderizar templates:
  - Pode ocorrer por incompatibilidade de versões entre `fastapi`, `starlette` e `jinja2`.
  - Solução usada neste repositório: renderizar templates diretamente com Jinja2 (`Environment`) dentro de `api.py`.
  - Alternativa: alinhar versões no `requirements.txt` e usar `fastapi.templating.Jinja2Templates`.

- Porta em uso: altere o `--port` do `uvicorn` ou mate processo que estiver escutando.



from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from jinja2 import Environment, FileSystemLoader, select_autoescape

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

templates = Environment(
    loader=FileSystemLoader("frontend/templates"),
    autoescape=select_autoescape()
)

class Requisicao(BaseModel):
    name: str
    email: str


app.mount("/static", StaticFiles(directory="frontend/static/"), name="static")


# Endpoint GET básico
@app.get("/", response_class=HTMLResponse)
async def exibir_pagina(request: Request):
    template = templates.get_template("index.html")
    content = template.render(request=request)
    return HTMLResponse(content)

@app.post("/api")
def receber_requisicao(requisicao: Requisicao):
    # Aqui você pode processar os dados recebidos
    print(f"Nome: {requisicao.name}, Email: {requisicao.email}")

    return {
        "status" : "success",
        "message" : f"Requisição {requisicao.name} recebida com sucesso!",
        "dados" : requisicao
    }


from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
app = FastAPI()

app.mount("/static", StaticFiles(directory="frontend"), name="static")


# Endpoint GET básico
@app.get("/")
def abrir_site():
    return FileResponse("frontend/index.html")



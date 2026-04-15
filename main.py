from fastapi import FastAPI
from model import Request
from logic import calculated_data
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all for now
    allow_credentials=True,
    allow_methods=["*"],  # THIS fixes 405
    allow_headers=["*"],
)
@app.post("/invoice")
def create_invoice(request: Request):
    response = calculated_data(request)
    return response
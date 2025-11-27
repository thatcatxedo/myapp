from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

MONGO_URI = os.getenv("MONGO_URI", "mongodb://myapp:myapppass123@mongodb.mongodb.svc.cluster.local:27017/myapp")
client = MongoClient(MONGO_URI)
db = client.myapp

@app.get("/")
def root():
    return {"message": "Hello from FastAPI!"}

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.get("/items")
def get_items():
    items = list(db.items.find({}, {"_id": 0}))
    return {"items": items}

@app.post("/items")
def add_item(name: str):
    db.items.insert_one({"name": name})
    return {"message": f"Added {name}"}

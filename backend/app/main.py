from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import Base, engine
from .routers import admin_routes, audit_routes, auth_routes, user_routes

Base.metadata.create_all(bind=engine)

app = FastAPI(title="IAM Dissertation Web App", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router)
app.include_router(user_routes.router)
app.include_router(admin_routes.router)
app.include_router(audit_routes.router)


@app.get("/")
def root():
    return {"message": "IAM backend is running"}

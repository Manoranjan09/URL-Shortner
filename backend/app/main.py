from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
import secrets
from fastapi.responses import RedirectResponse
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base, get_db
from app.models import URL
from app.schemas import URLCreate

Base.metadata.create_all(bind=engine)

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "URL Shortener API is running"}


@app.post("/shorten")
def shorten_url(data: URLCreate, db: Session = Depends(get_db)):

    while True:
        short_code = secrets.token_urlsafe(5)

        existing_url = db.query(URL).filter(
            URL.short_code == short_code
        ).first()

        if not existing_url:
            break

    new_url = URL(
    original_url=str(data.url),
    short_code=short_code
)

    db.add(new_url)
    db.commit()

    return {
        "short_code": short_code
    }


@app.get("/{short_code}")
def redirect_url(short_code: str, db: Session = Depends(get_db)):

    url_record = db.query(URL).filter(
        URL.short_code == short_code
    ).first()

    if not url_record:
        return {"error": "Short URL not found"}

    url_record.clicks += 1
    db.commit()

    return RedirectResponse(url_record.original_url)


@app.get("/analytics/{short_code}")
def analytics(short_code: str, db: Session = Depends(get_db)):

    url_record = db.query(URL).filter(
        URL.short_code == short_code
    ).first()

    if not url_record:
        return {"error": "Short URL not found"}

    return {
    "original_url": url_record.original_url,
    "short_code": url_record.short_code,
    "short_url": f"http://127.0.0.1:8000/{url_record.short_code}",
    "clicks": url_record.clicks
}
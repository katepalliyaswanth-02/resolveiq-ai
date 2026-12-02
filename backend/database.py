import os

from pathlib import Path

from dotenv import load_dotenv

from sqlalchemy import create_engine

from sqlalchemy.orm import (
    sessionmaker,
    declarative_base
)


load_dotenv()


BASE_DIR = Path(__file__).resolve().parent

DATA_DIR = BASE_DIR / "data"

DATA_DIR.mkdir(
    parents=True,
    exist_ok=True
)


DATABASE_URL = os.getenv(
    "DATABASE_URL",
    ""
).strip()


# Default local SQLite database
if not DATABASE_URL:

    DATABASE_URL = (
        f"sqlite:///{DATA_DIR / 'support.db'}"
    )


# PostgreSQL URL compatibility
if DATABASE_URL.startswith("postgres://"):

    DATABASE_URL = DATABASE_URL.replace(
        "postgres://",
        "postgresql+psycopg://",
        1
    )

elif DATABASE_URL.startswith("postgresql://"):

    DATABASE_URL = DATABASE_URL.replace(
        "postgresql://",
        "postgresql+psycopg://",
        1
    )


# SQLite Configuration
if DATABASE_URL.startswith("sqlite"):

    engine = create_engine(
        DATABASE_URL,
        connect_args={
            "check_same_thread": False
        }
    )


# PostgreSQL Configuration
else:

    engine = create_engine(
        DATABASE_URL,
        pool_pre_ping=True
    )


SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


Base = declarative_base()


# Database Dependency
def get_db():

    db = SessionLocal()

    try:

        yield db

    finally:

        db.close()
import os
import psycopg2
import redis

from pymongo import MongoClient
from dotenv import load_dotenv
from psycopg2.extras import RealDictCursor
from contextlib import contextmanager

load_dotenv()


# ==========================================
# PostgreSQL Connection
# ==========================================

def get_postgres_connection():
    return psycopg2.connect(
        host=os.getenv("POSTGRES_HOST", "localhost"),
        port=int(os.getenv("POSTGRES_PORT", 5432)),
        database=os.getenv("POSTGRES_DB"),
        user=os.getenv("POSTGRES_USER"),
        password=os.getenv("POSTGRES_PASSWORD"),
        cursor_factory=RealDictCursor,
        connect_timeout=5
    )


@contextmanager
def postgres_connection():
    conn = get_postgres_connection()

    try:
        yield conn
        conn.commit()

    except Exception:
        conn.rollback()
        raise

    finally:
        conn.close()


# ==========================================
# MongoDB Connection
# ==========================================

mongo_client = MongoClient(
    os.getenv("MONGO_URI"),
    serverSelectionTimeoutMS=5000
)

mongo_db = mongo_client[
    os.getenv("MONGO_DB", "ticketing_db")
]

event_content = mongo_db["event_content"]


# ==========================================
# Redis Connection
# ==========================================

redis_client = redis.Redis(
    host=os.getenv("REDIS_HOST", "localhost"),
    port=int(os.getenv("REDIS_PORT", 6379)),
    db=int(os.getenv("REDIS_DB", 0)),
    decode_responses=True,
    socket_connect_timeout=5,
    socket_timeout=5
)

CACHE_TTL = int(os.getenv("CACHE_TTL", 300))
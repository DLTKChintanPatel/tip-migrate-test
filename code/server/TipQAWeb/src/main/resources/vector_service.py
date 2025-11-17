#!/usr/bin/env python3
"""
DELA Vector Service - Python Bridge for Vectorlite Operations

This service handles all vector operations using vectorlite in Python,
bypassing the Java/JNI crash issue on Windows.

Usage from Java:
    python vector_service.py insert <db_path> <rowid> <embedding_json>
    python vector_service.py search <db_path> <query_embedding_json> <limit>
    python vector_service.py init <db_path>
"""

import sys
import json
import sqlite3
import numpy as np
from pathlib import Path


def load_vectorlite(conn):
    """Load vectorlite extension"""
    try:
        import vectorlite_py
        vectorlite_py.load_vectorlite(conn)
        return True
    except Exception as e:
        print(f"ERROR: Failed to load vectorlite: {e}", file=sys.stderr)
        return False


def init_database(db_path):
    """Initialize database with vector tables"""
    try:
        conn = sqlite3.connect(db_path)
        conn.enable_load_extension(True)  # Enable extension loading
        cursor = conn.cursor()

        # Load vectorlite
        if not load_vectorlite(conn):
            return {"success": False, "error": "Failed to load vectorlite"}

        # Check if table exists
        cursor.execute(
            "SELECT name FROM sqlite_master WHERE type='table' AND name='dela_embeddings'"
        )
        if cursor.fetchone():
            return {"success": True, "message": "Table already exists"}

        # Create vector table with HNSW index
        cursor.execute("""
            CREATE VIRTUAL TABLE dela_embeddings USING vectorlite(
                embedding float32[3072] cosine,
                hnsw(max_elements=100000, M=32, ef_construction=200)
            )
        """)

        # Create sequence table for rowid generation
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS dela_embedding_sequence (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                next_rowid INTEGER NOT NULL DEFAULT 1
            )
        """)
        cursor.execute(
            "INSERT OR IGNORE INTO dela_embedding_sequence (id, next_rowid) VALUES (1, 1)"
        )

        conn.commit()
        conn.close()

        return {"success": True, "message": "Vector tables created successfully"}

    except Exception as e:
        return {"success": False, "error": str(e)}


def insert_embedding(db_path, rowid, embedding_json):
    """Insert vector embedding into database"""
    try:
        # Parse embedding JSON
        embedding = json.loads(embedding_json)
        if len(embedding) != 3072:
            return {"success": False, "error": f"Expected 3072 dimensions, got {len(embedding)}"}

        # Convert to numpy float32 array
        vec = np.array(embedding, dtype=np.float32)

        # Validate for NaN/Infinity
        if np.any(np.isnan(vec)):
            vec = np.nan_to_num(vec, nan=0.0)
        if np.any(np.isinf(vec)):
            vec = np.nan_to_num(vec, posinf=1.0, neginf=-1.0)

        # Connect to database
        conn = sqlite3.connect(db_path)
        conn.enable_load_extension(True)  # Enable extension loading
        cursor = conn.cursor()

        # Load vectorlite
        if not load_vectorlite(conn):
            return {"success": False, "error": "Failed to load vectorlite"}

        # Insert vector
        cursor.execute(
            "INSERT INTO dela_embeddings(rowid, embedding) VALUES (?, ?)",
            (int(rowid), vec.tobytes())
        )

        # Update sequence
        cursor.execute(
            "UPDATE dela_embedding_sequence SET next_rowid = ? WHERE id = 1",
            (int(rowid) + 1,)
        )

        conn.commit()
        conn.close()

        return {"success": True, "rowid": int(rowid)}

    except Exception as e:
        return {"success": False, "error": str(e)}


def search_vectors(db_path, query_embedding_json, limit=10, similarity_threshold=0.0):
    """Search for similar vectors"""
    try:
        # Parse query embedding
        query = json.loads(query_embedding_json)
        if len(query) != 3072:
            return {"success": False, "error": f"Expected 3072 dimensions, got {len(query)}"}

        # Convert to numpy float32 array
        query_vec = np.array(query, dtype=np.float32)

        # Connect to database
        conn = sqlite3.connect(db_path)
        conn.enable_load_extension(True)  # Enable extension loading
        cursor = conn.cursor()

        # Load vectorlite
        if not load_vectorlite(conn):
            return {"success": False, "error": "Failed to load vectorlite"}

        # Search for similar vectors
        results = cursor.execute("""
            SELECT rowid, distance
            FROM dela_embeddings
            WHERE embedding MATCH ?
            ORDER BY distance
            LIMIT ?
        """, (query_vec.tobytes(), int(limit))).fetchall()

        conn.close()

        # Filter by similarity threshold (cosine distance: 0 = identical, 2 = opposite)
        # Convert to similarity score: similarity = 1 - (distance / 2)
        filtered_results = [
            {"rowid": rowid, "distance": float(dist), "similarity": 1 - (float(dist) / 2)}
            for rowid, dist in results
            if (1 - (float(dist) / 2)) >= similarity_threshold
        ]

        return {"success": True, "results": filtered_results, "count": len(filtered_results)}

    except Exception as e:
        return {"success": False, "error": str(e)}


def get_next_rowid(db_path):
    """Get next available rowid"""
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()

        cursor.execute("SELECT next_rowid FROM dela_embedding_sequence WHERE id = 1")
        result = cursor.fetchone()
        conn.close()

        if result:
            return {"success": True, "next_rowid": result[0]}
        else:
            return {"success": False, "error": "Sequence table not initialized"}

    except Exception as e:
        return {"success": False, "error": str(e)}


def main():
    """Command-line interface for vector service"""
    if len(sys.argv) < 3:
        print("Usage:")
        print("  python vector_service.py init <db_path>")
        print("  python vector_service.py insert <db_path> <rowid> <embedding_json>")
        print("  python vector_service.py search <db_path> <query_json> <limit> [<threshold>]")
        print("  python vector_service.py next_rowid <db_path>")
        sys.exit(1)

    command = sys.argv[1]
    db_path = sys.argv[2]

    result = None

    if command == "init":
        result = init_database(db_path)

    elif command == "insert":
        if len(sys.argv) < 4:
            result = {"success": False, "error": "Missing arguments: rowid required"}
        else:
            rowid = sys.argv[3]
            # Read embedding from STDIN if not provided as argument (avoids Windows cmd line length limit)
            if len(sys.argv) >= 5:
                embedding_json = sys.argv[4]
            else:
                embedding_json = sys.stdin.read().strip()
            result = insert_embedding(db_path, rowid, embedding_json)

    elif command == "search":
        if len(sys.argv) < 4:
            result = {"success": False, "error": "Missing arguments: limit and threshold required"}
        else:
            # Read query from STDIN if not provided as argument (avoids Windows cmd line length limit)
            if len(sys.argv) >= 5:
                query_json = sys.argv[3]
                limit = sys.argv[4]
                threshold = float(sys.argv[5]) if len(sys.argv) > 5 else 0.0
            else:
                limit = sys.argv[3]
                threshold = float(sys.argv[4]) if len(sys.argv) > 4 else 0.0
                query_json = sys.stdin.read().strip()
            result = search_vectors(db_path, query_json, limit, threshold)

    elif command == "next_rowid":
        result = get_next_rowid(db_path)

    else:
        result = {"success": False, "error": f"Unknown command: {command}"}

    # Output result as JSON
    print(json.dumps(result))


if __name__ == "__main__":
    main()


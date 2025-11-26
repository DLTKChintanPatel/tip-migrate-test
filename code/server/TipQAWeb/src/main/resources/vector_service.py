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
        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.enable_load_extension(True)  # Enable extension loading
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")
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

        # Create HNSW index file path (same directory as database)
        from pathlib import Path
        db_dir = Path(db_path).parent
        index_file_path = str(db_dir / "dela_embeddings.hnsw")

        print(f"Creating persistent HNSW index at: {index_file_path}", file=sys.stderr)

        # Create vector table with PERSISTENT HNSW index
        # The third parameter is the index file path for persistence
        cursor.execute(f"""
            CREATE VIRTUAL TABLE dela_embeddings USING vectorlite(
                embedding float32[3072] cosine,
                hnsw(max_elements=100000, M=32, ef_construction=200),
                '{index_file_path}'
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

        # Connect to database with WAL mode and busy timeout for concurrent access
        conn = sqlite3.connect(db_path, timeout=30.0)  # 30 second timeout
        conn.enable_load_extension(True)  # Enable extension loading

        # Enable WAL mode for concurrent reads/writes
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")  # 30 seconds in milliseconds

        cursor = conn.cursor()

        # Load vectorlite
        if not load_vectorlite(conn):
            return {"success": False, "error": "Failed to load vectorlite"}

        # Debug: Log insert attempt
        print(f"DEBUG INSERT: About to insert rowid={rowid}, vec_bytes_len={len(vec.tobytes())}", file=sys.stderr)

        try:
            # Insert vector
            cursor.execute(
                "INSERT INTO dela_embeddings(rowid, embedding) VALUES (?, ?)",
                (int(rowid), vec.tobytes())
            )
            print(f"DEBUG INSERT: Execute successful, rowid={rowid}", file=sys.stderr)

            # Update sequence
            cursor.execute(
                "UPDATE dela_embedding_sequence SET next_rowid = ? WHERE id = 1",
                (int(rowid) + 1,)
            )
            print(f"DEBUG INSERT: Sequence updated to {int(rowid) + 1}", file=sys.stderr)

            # Commit transaction
            conn.commit()
            print(f"DEBUG INSERT: Commit successful", file=sys.stderr)

            # Note: We cannot verify with COUNT(*) or SELECT on vectorlite virtual tables
            # But we can trust that if INSERT and COMMIT succeeded without exception, it worked
            conn.close()

            return {"success": True, "rowid": int(rowid)}

        except Exception as insert_error:
            error_msg = f"Insert failed: {str(insert_error)}, Error type: {type(insert_error).__name__}"
            print(f"ERROR INSERT: {error_msg}", file=sys.stderr)
            conn.rollback()
            conn.close()
            return {"success": False, "error": error_msg}

    except Exception as e:
        return {"success": False, "error": str(e)}


def search_vectors(db_path, query_embedding_json, limit=10, similarity_threshold=0.0):
    """
    Search for similar vectors using persistent HNSW index

    This function searches the dela_embeddings table which is backed by
    a persistent HNSW index file (dela_embeddings.hnsw). The index file
    provides fast approximate nearest neighbor search with persistence.
    """
    try:
        # Parse query embedding
        if not query_embedding_json or query_embedding_json.strip() == "":
            return {"success": False, "error": "Empty query embedding JSON"}

        try:
            query = json.loads(query_embedding_json)
        except json.JSONDecodeError as e:
            return {"success": False, "error": f"Invalid JSON: {str(e)}, received: {query_embedding_json[:100]}..."}

        # Validate query is a list
        if not isinstance(query, list):
            return {"success": False, "error": f"Query must be a list, got {type(query).__name__}: {query}"}

        if len(query) != 3072:
            return {"success": False, "error": f"Expected 3072 dimensions, got {len(query)}"}

        # Convert to numpy float32 array
        query_vec = np.array(query, dtype=np.float32)

        # Verify HNSW index file exists
        from pathlib import Path
        db_dir = Path(db_path).parent
        index_file_path = db_dir / "dela_embeddings.hnsw"

        if index_file_path.exists():
            index_size = index_file_path.stat().st_size
            print(f"DEBUG SEARCH: Using persistent HNSW index: {index_file_path}", file=sys.stderr)
            print(f"DEBUG SEARCH: Index file size: {index_size:,} bytes", file=sys.stderr)
        else:
            print(f"WARNING SEARCH: HNSW index file not found at {index_file_path}", file=sys.stderr)

        # Connect to database with WAL mode and busy timeout for concurrent access
        conn = sqlite3.connect(db_path, timeout=30.0)  # 30 second timeout
        conn.enable_load_extension(True)  # Enable extension loading

        # Enable WAL mode for concurrent reads/writes
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")  # 30 seconds in milliseconds

        cursor = conn.cursor()

        # Load vectorlite
        if not load_vectorlite(conn):
            return {"success": False, "error": "Failed to load vectorlite"}

        # Note: Cannot use COUNT(*) on vectorlite virtual tables - they only support knn_search queries
        # So we skip the count check and proceed directly to search

        # Debug: Log query parameters
        print(f"DEBUG: About to execute knn_search with limit={limit}", file=sys.stderr)
        print(f"DEBUG: Query vector shape: {query_vec.shape}, dtype: {query_vec.dtype}", file=sys.stderr)
        print(f"DEBUG: Query vector bytes length: {len(query_vec.tobytes())}", file=sys.stderr)

        try:
            # ================================================================
            # VECTOR SEARCH USING PERSISTENT HNSW INDEX
            # ================================================================
            # This knn_search query uses the persistent HNSW index file
            # (dela_embeddings.hnsw) for fast approximate nearest neighbor search.
            # The vectorlite extension automatically loads the index from disk
            # when the table is accessed, providing both speed and persistence.
            # ================================================================
            results = cursor.execute("""
                SELECT rowid, distance
                FROM dela_embeddings
                WHERE knn_search(embedding, knn_param(?, ?))
            """, (query_vec.tobytes(), int(limit))).fetchall()

            print(f"DEBUG SEARCH: ✓ HNSW index search completed, found {len(results)} results", file=sys.stderr)
            if results:
                print(f"DEBUG SEARCH: Top result: rowid={results[0][0]}, distance={results[0][1]:.4f}", file=sys.stderr)
        except Exception as query_error:
            error_msg = f"SQL query failed: {str(query_error)}, Error type: {type(query_error).__name__}"
            print(f"ERROR: {error_msg}", file=sys.stderr)
            conn.close()
            return {"success": False, "error": error_msg}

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
        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")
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
    try:
        if len(sys.argv) < 3:
            result = {
                "success": False,
                "error": "Insufficient arguments",
                "usage": "python vector_service.py <command> <db_path> [args...]",
                "commands": ["init", "insert", "search", "next_rowid"]
            }
            print(json.dumps(result), file=sys.stderr)
            sys.exit(1)

        command = sys.argv[1]
        db_path = sys.argv[2]

        result = None

        if command == "init":
            result = init_database(db_path)

        elif command == "insert":
            if len(sys.argv) < 4:
                result = {"success": False, "error": "Missing arguments: rowid required, embedding via STDIN"}
            else:
                rowid = sys.argv[3]
                # Read embedding from STDIN
                embedding_json = sys.stdin.read().strip()
                if not embedding_json:
                    result = {"success": False, "error": "No embedding data received via STDIN"}
                else:
                    result = insert_embedding(db_path, rowid, embedding_json)

        elif command == "search":
            if len(sys.argv) < 5:
                result = {"success": False, "error": f"Missing arguments: need <db> <limit> <threshold>, got {len(sys.argv)} args"}
            else:
                # Read query embedding from STDIN (to avoid Windows command-line length limit)
                query_json = sys.stdin.read().strip()

                # Debug: log what we received from STDIN
                print(f"DEBUG: Received {len(query_json)} chars from STDIN", file=sys.stderr)
                if len(query_json) > 0:
                    print(f"DEBUG: First 200 chars: {query_json[:min(200, len(query_json))]}", file=sys.stderr)
                    if len(query_json) > 100:
                        print(f"DEBUG: Last 100 chars: {query_json[-100:]}", file=sys.stderr)

                if not query_json:
                    result = {"success": False, "error": "No query embedding received via STDIN"}
                else:
                    limit = int(sys.argv[3])
                    threshold = float(sys.argv[4])
                    result = search_vectors(db_path, query_json, limit, threshold)

        elif command == "next_rowid":
            result = get_next_rowid(db_path)

        else:
            result = {"success": False, "error": f"Unknown command: {command}"}

        # Output result as JSON to STDOUT
        print(json.dumps(result))
        sys.stdout.flush()

    except Exception as e:
        # Catch any unhandled exceptions
        error_result = {
            "success": False,
            "error": str(e),
            "error_type": type(e).__name__
        }
        print(json.dumps(error_result), file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()

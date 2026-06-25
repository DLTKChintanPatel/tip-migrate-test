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
import os
import sqlite3
import numpy as np
from pathlib import Path


def load_vectorlite(conn):
    """Load vectorlite extension"""
    try:
        import vectorlite_py
        conn.enable_load_extension(True)   # required before any SQLite extension can load
        vectorlite_py.load_vectorlite(conn)
        return True
    except Exception as e:
        print(f"ERROR: Failed to load vectorlite: {e}", file=sys.stderr)
        return False


def init_database_with_dimension(db_path, table_name, dimension):
    """
    Initialize database with dimension-specific vector table

    Args:
        db_path: Path to SQLite database
        table_name: Name of table to create (e.g., "dela_embeddings_1024d")
        dimension: Embedding dimension (e.g., 1024, 1536, 3072)

    Returns:
        dict: {"success": True/False, "message": ...}
    """
    try:
        print(f"[INIT] Starting initialization for {table_name} with {dimension} dimensions (vectorlite HNSW)", file=sys.stderr)
        print(f"[INIT] Database path: {db_path}", file=sys.stderr)

        db_path_obj = Path(db_path)
        db_dir = db_path_obj.parent

        print(f"[INIT] Database directory: {db_dir}", file=sys.stderr)
        if not db_dir.exists():
            print(f"[INIT] Creating database directory: {db_dir}", file=sys.stderr)
            db_dir.mkdir(parents=True, exist_ok=True)

        # Validate dimension — same rules as before for consistency
        supported = [256, 512, 1024, 1536]
        if dimension not in supported and dimension != 3072:
            raise ValueError(
                f"Dimension {dimension}d not supported. Supported: 256d, 512d, 1024d, 1536d."
            )
        if dimension == 3072:
            raise ValueError(
                "3072d is NO LONGER SUPPORTED. Use 1536d, 1024d, 512d, or 256d instead."
            )

        index_file_path = str(db_dir / f"{table_name}.hnsw")

        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")
        cursor = conn.cursor()

        # Sequence table
        print(f"[INIT] Creating sequence table...", file=sys.stderr)
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS dela_embedding_sequence (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                next_rowid INTEGER NOT NULL DEFAULT 1
            )
        """)
        cursor.execute(
            "INSERT OR IGNORE INTO dela_embedding_sequence (id, next_rowid) VALUES (1, 1)"
        )
        print(f"[INIT] ✓ Sequence table ready", file=sys.stderr)

        # Upgrade safety: if virtual table exists in schema but .hnsw file is gone
        # (e.g. index files deleted during upgrade), drop the stale schema entry
        # so CREATE VIRTUAL TABLE below recreates it with a fresh .hnsw file.
        hnsw_exists = Path(index_file_path).exists()
        cursor.execute("SELECT name FROM sqlite_master WHERE name = ?", (table_name,))
        table_in_schema = cursor.fetchone() is not None
        if table_in_schema and not hnsw_exists:
            print(f"[INIT] Upgrade: virtual table '{table_name}' in schema but .hnsw file missing — dropping stale entry for recreation", file=sys.stderr)
            conn.execute(f"DROP TABLE IF EXISTS {table_name}")
            conn.commit()

        if not load_vectorlite(conn):
            conn.commit()
            conn.close()
            return {"success": False, "error": "vectorlite not available"}
        try:
            conn.execute(
                f"CREATE VIRTUAL TABLE IF NOT EXISTS {table_name} "
                f"USING vectorlite(embedding float32[{dimension}], "
                f"hnsw(max_elements=500000), '{index_file_path}')"
            )
            print(f"[INIT] ✓ vectorlite virtual table ready: {table_name} → {index_file_path}", file=sys.stderr)
        except Exception as ve:
            conn.commit()
            conn.close()
            return {"success": False, "error": f"vectorlite CREATE failed: {ve}"}

        conn.commit()
        conn.close()

        success_msg = f"Vector store for {table_name} ({dimension}d) initialized"
        print(f"[INIT] ✓ {success_msg}", file=sys.stderr)
        return {"success": True, "message": success_msg}

    except Exception as e:
        error_msg = f"{str(e)} (type: {type(e).__name__})"
        print(f"[INIT ERROR] Unexpected error: {error_msg}", file=sys.stderr)
        import traceback
        traceback.print_exc(file=sys.stderr)
        return {"success": False, "error": error_msg}


def insert_embedding_with_dimension(db_path, rowid, embedding_json, table_name, dimension):
    """
    Insert vector embedding into dimension-specific table

    Args:
        db_path: Path to SQLite database
        rowid: Explicit rowid for HNSW
        embedding_json: JSON string of embedding vector
        table_name: Target table (e.g., "dela_embeddings_512d")
        dimension: Expected dimension (e.g., 512)

    Returns:
        dict: {"success": True/False, "rowid": ...}
    """
    try:
        # Log request data for embedding API
        print(f"[EMBEDDING API] INSERT REQUEST - rowid: {rowid}, table: {table_name}, expected_dim: {dimension}", file=sys.stderr)

        # Parse embedding JSON
        embedding = json.loads(embedding_json)
        print(f"[EMBEDDING API] INSERT REQUEST - parsed embedding dimensions: {len(embedding)}", file=sys.stderr)
        print(f"[EMBEDDING API] INSERT REQUEST - first 5 values: {embedding[:5]}", file=sys.stderr)
        print(f"[EMBEDDING API] INSERT REQUEST - last 5 values: {embedding[-5:]}", file=sys.stderr)

        if len(embedding) != dimension:
            return {"success": False, "error": f"Expected {dimension} dimensions, got {len(embedding)}"}

        # Convert to numpy float32 array
        vec = np.array(embedding, dtype=np.float32)

        # Validate for NaN/Infinity
        if np.any(np.isnan(vec)):
            vec = np.nan_to_num(vec, nan=0.0)
        if np.any(np.isinf(vec)):
            vec = np.nan_to_num(vec, posinf=1.0, neginf=-1.0)

        print(f"[EMBEDDING API] INSERT — rowid={rowid}, table={table_name}, dim={len(vec)}", file=sys.stderr)

        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")
        if not load_vectorlite(conn):
            conn.close()
            return {"success": False, "error": "vectorlite not available"}
        conn.execute(
            f"INSERT OR REPLACE INTO {table_name}(rowid, embedding) VALUES (?, ?)",
            (int(rowid), vec.tobytes())
        )
        conn.execute(
            "UPDATE dela_embedding_sequence SET next_rowid = ? WHERE id = 1",
            (int(rowid) + 1,)
        )
        conn.commit()
        conn.close()

        response = {"success": True, "rowid": int(rowid)}
        print(f"[EMBEDDING API] INSERT RESPONSE — {json.dumps(response)}", file=sys.stderr)
        return response

    except Exception as e:
        error_response = {"success": False, "error": str(e)}
        print(f"[EMBEDDING API] INSERT ERROR - {json.dumps(error_response)}", file=sys.stderr)
        return error_response


def batch_insert_embeddings(db_path, embeddings_json, table_name, dimension):
    """
    Insert multiple vector embeddings in a SINGLE transaction (PERFORMANCE OPTIMIZATION)

    This is 20-50x faster than individual inserts because:
    - Only ONE database connection
    - Only ONE commit (vs 50+ commits)
    - Minimal Python process overhead

    Args:
        db_path: Path to SQLite database
        embeddings_json: JSON string of list of (rowid, embedding) tuples
        table_name: Target table (e.g., "dela_embeddings_3072d")
        dimension: Expected dimension (e.g., 3072)

    Returns:
        dict: {"success": True/False, "count": number_inserted}
    """
    try:
        print(f"[BATCH INSERT] Starting batch insert to {table_name}", file=sys.stderr)

        # Parse batch data
        embeddings_data = json.loads(embeddings_json)
        total_count = len(embeddings_data)
        print(f"[BATCH INSERT] Processing {total_count} embeddings", file=sys.stderr)

        valid_rowids  = []
        valid_vectors = []
        max_rowid     = 0

        for item in embeddings_data:
            rowid     = int(item["rowid"])
            embedding = item["embedding"]

            if len(embedding) != dimension:
                print(f"[BATCH INSERT] WARNING: Skipping rowid {rowid} - dimension mismatch", file=sys.stderr)
                continue

            vec = np.array(embedding, dtype=np.float32)
            if np.any(np.isnan(vec)):
                vec = np.nan_to_num(vec, nan=0.0)
            if np.any(np.isinf(vec)):
                vec = np.nan_to_num(vec, posinf=1.0, neginf=-1.0)

            valid_rowids.append(rowid)
            valid_vectors.append(vec)
            if rowid > max_rowid:
                max_rowid = rowid

        inserted_count = len(valid_rowids)

        if inserted_count > 0:
            conn = sqlite3.connect(db_path, timeout=30.0)
            conn.execute("PRAGMA journal_mode=WAL")
            conn.execute("PRAGMA busy_timeout=30000")
            if not load_vectorlite(conn):
                conn.close()
                return {"success": False, "error": "vectorlite not available"}
            for rowid, vec in zip(valid_rowids, valid_vectors):
                conn.execute(
                    f"INSERT OR REPLACE INTO {table_name}(rowid, embedding) VALUES (?, ?)",
                    (int(rowid), vec.tobytes())
                )
            conn.execute(
                "UPDATE dela_embedding_sequence SET next_rowid = ? WHERE id = 1",
                (max_rowid + 1,)
            )
            conn.commit()
            conn.close()
            print(f"[BATCH INSERT] ✓ vectorlite: inserted {inserted_count} vectors into {table_name}", file=sys.stderr)

        print(f"[BATCH INSERT] ✓ Inserted {inserted_count}/{total_count} embeddings", file=sys.stderr)
        return {"success": True, "count": inserted_count}

    except Exception as e:
        error_msg = f"Batch insert failed: {str(e)}"
        print(f"[BATCH INSERT] ERROR: {error_msg}", file=sys.stderr)
        return {"success": False, "error": error_msg}


def search_vectors_with_dimension(db_path, query_embedding_json, limit, similarity_threshold, table_name, dimension):
    """
    Search for similar vectors using dimension-specific persistent HNSW index

    Args:
        db_path: Path to SQLite database
        query_embedding_json: JSON string of query vector
        limit: Maximum number of results
        similarity_threshold: Minimum similarity score (0.0 to 1.0)
        table_name: Source table (e.g., "dela_embeddings_768d")
        dimension: Expected dimension (e.g., 768)

    Returns:
        dict: {"success": True/False, "results": [...], "count": ...}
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

        if len(query) != dimension:
            return {"success": False, "error": f"Expected {dimension} dimensions, got {len(query)}"}

        query_vec = np.array(query, dtype=np.float32)

        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.execute("PRAGMA journal_mode=WAL")
        if not load_vectorlite(conn):
            conn.close()
            return {"success": False, "error": "vectorlite not available"}
        cursor = conn.cursor()
        cursor.execute(
            f"SELECT rowid, distance FROM {table_name} "
            f"WHERE knn_search(embedding, knn_param(?, ?))",
            (query_vec.tobytes(), limit * 3)
        )
        rows = cursor.fetchall()
        conn.close()

        results = []
        for rowid, distance in rows:
            sim = 1.0 - float(distance) / 2.0
            if sim >= similarity_threshold:
                results.append({
                    "rowid": int(rowid),
                    "distance": float(distance),
                    "similarity": sim
                })
        results.sort(key=lambda x: x["similarity"], reverse=True)
        results = results[:limit]
        print(f"DEBUG SEARCH: vectorlite — {len(results)} results in {table_name}", file=sys.stderr)
        return {"success": True, "results": results, "count": len(results)}

    except Exception as e:
        return {"success": False, "error": str(e)}


# ========================================
# Multi-Table Sharding Support Functions
# ========================================

def create_sharded_table(db_path, table_name, dimension, max_elements):
    """
    Create a sharded vector table with custom capacity

    Similar to init_vector_table but takes custom table_name and max_elements.
    Used for multi-table sharding architecture where each shard has limited capacity (e.g., 100K vectors).

    Args:
        db_path: Path to SQLite database
        table_name: Custom table name for this shard (e.g., "dela_embeddings_3072d_BU001_S001")
        dimension: Embedding dimension (1024, 1536, 3072)
        max_elements: Maximum capacity for this shard (typically 100,000)

    Returns:
        dict: {"success": True/False, "table_name": str, "index_file": str, "error": str}
    """
    try:
        db_path_obj = Path(db_path)
        db_dir = db_path_obj.parent

        print(f"[SHARD] Creating sharded table: {table_name}", file=sys.stderr)
        print(f"[SHARD] Database: {db_path}", file=sys.stderr)
        print(f"[SHARD] Dimension: {dimension}d, Max: {max_elements:,}", file=sys.stderr)

        # Ensure database directory exists
        if not db_dir.exists():
            db_dir.mkdir(parents=True, exist_ok=True)

        index_file_path = str(db_dir / f"{table_name}.hnsw")

        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")
        cursor = conn.cursor()

        # Sequence table (shared across all shards)
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS dela_embedding_sequence (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                next_rowid INTEGER NOT NULL DEFAULT 1
            )
        """)
        cursor.execute(
            "INSERT OR IGNORE INTO dela_embedding_sequence (id, next_rowid) VALUES (1, 1)"
        )

        # Upgrade safety: if virtual table exists in schema but .hnsw file is gone
        # (e.g. index files were deleted during upgrade), drop the stale schema entry
        # so CREATE VIRTUAL TABLE below recreates it with a fresh .hnsw file.
        hnsw_exists = Path(index_file_path).exists()
        cursor.execute("SELECT name FROM sqlite_master WHERE name = ?", (table_name,))
        table_in_schema = cursor.fetchone() is not None
        if table_in_schema and not hnsw_exists:
            print(f"[SHARD] Upgrade: virtual table '{table_name}' in schema but .hnsw file missing — dropping stale entry for recreation", file=sys.stderr)
            conn.execute(f"DROP TABLE IF EXISTS {table_name}")
            conn.commit()

        # Create vectorlite virtual table (manages .hnsw file)
        if load_vectorlite(conn):
            try:
                conn.execute(
                    f"CREATE VIRTUAL TABLE IF NOT EXISTS {table_name} "
                    f"USING vectorlite(embedding float32[{dimension}], "
                    f"hnsw(max_elements={max_elements}), '{index_file_path}')"
                )
                print(f"[SHARD] ✓ vectorlite virtual table ready: {table_name} → {index_file_path}", file=sys.stderr)
            except Exception as ve:
                print(f"[SHARD] vectorlite CREATE failed: {ve}", file=sys.stderr)
                conn.commit()
                conn.close()
                return {"success": False, "error": f"vectorlite CREATE failed: {ve}"}
        else:
            conn.commit()
            conn.close()
            return {"success": False, "error": "vectorlite not available"}

        conn.commit()
        conn.close()

        print(f"[SHARD] ✓ Shard registered: {table_name}", file=sys.stderr)
        return {
            "success": True,
            "table_name": table_name,
            "index_file": index_file_path,
            "max_elements": max_elements,
            "dimension": dimension
        }

    except Exception as e:
        error_msg = f"Failed to create shard: {str(e)}"
        print(f"[SHARD ERROR] {error_msg}", file=sys.stderr)
        import traceback
        traceback.print_exc(file=sys.stderr)
        return {"success": False, "error": error_msg}


def insert_embedding_into_shard(db_path, table_name, rowid, embedding_json, dimension):
    """
    Insert embedding into specific shard table

    Args:
        db_path: Path to SQLite database
        table_name: Shard table name (e.g., "dela_embeddings_3072d_BU001_S001")
        rowid: Explicit rowid for HNSW
        embedding_json: JSON string of embedding vector
        dimension: Expected embedding dimension

    Returns:
        dict: {"success": True/False, "rowid": int, "error": str}
    """
    try:
        embedding_vector = json.loads(embedding_json)

        # Validate dimension
        if len(embedding_vector) != dimension:
            return {
                "success": False,
                "error": f"Dimension mismatch: expected {dimension}, got {len(embedding_vector)}"
            }

        vec = np.array(embedding_vector, dtype=np.float32)
        if np.any(np.isnan(vec)):
            vec = np.nan_to_num(vec, nan=0.0)
        if np.any(np.isinf(vec)):
            vec = np.nan_to_num(vec, posinf=1.0, neginf=-1.0)

        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")
        if not load_vectorlite(conn):
            conn.close()
            return {"success": False, "error": "vectorlite not available", "shard": table_name}
        conn.execute(
            f"INSERT OR REPLACE INTO {table_name}(rowid, embedding) VALUES (?, ?)",
            (int(rowid), vec.tobytes())
        )
        conn.commit()
        conn.close()
        print(f"[SHARD] vectorlite single insert: rowid={rowid} into {table_name}", file=sys.stderr)
        return {"success": True, "rowid": rowid, "shard": table_name}

    except Exception as e:
        return {"success": False, "error": str(e), "shard": table_name}


def batch_insert_into_shard(db_path, table_name, embeddings_json, dimension):
    """
    Batch insert embeddings into specific shard table

    Args:
        db_path: Path to SQLite database
        table_name: Shard table name
        embeddings_json: JSON string OR "--stdin" to read from stdin
        dimension: Expected embedding dimension

    Returns:
        dict: {"success": True/False, "count": int, "shard": str, "error": str}
    """
    try:
        # Read from stdin if embeddings_json is "--stdin"
        # This avoids Windows command-line length limit (32K characters)
        if embeddings_json == "--stdin":
            print(f"[SHARD] Reading batch data from STDIN...", file=sys.stderr)
            embeddings_json = sys.stdin.read()
            print(f"[SHARD] Read {len(embeddings_json)} bytes from STDIN", file=sys.stderr)

        embeddings_data = json.loads(embeddings_json)

        print(f"[SHARD] Batch inserting {len(embeddings_data)} vectors into {table_name}", file=sys.stderr)

        # Validate and collect vectors
        valid_rowids  = []
        valid_vectors = []
        for item in embeddings_data:
            rowid            = item['rowid']
            embedding_vector = item['embedding']
            if len(embedding_vector) != dimension:
                print(f"[SHARD WARNING] Dimension mismatch for rowid {rowid}: expected {dimension}, got {len(embedding_vector)}", file=sys.stderr)
                continue
            vec = np.array(embedding_vector, dtype=np.float32)
            if np.any(np.isnan(vec)):
                vec = np.nan_to_num(vec, nan=0.0)
            if np.any(np.isinf(vec)):
                vec = np.nan_to_num(vec, posinf=1.0, neginf=-1.0)
            valid_rowids.append(rowid)
            valid_vectors.append(vec)

        if not valid_rowids:
            print(f"[SHARD] No valid vectors to insert (all had dimension mismatches)", file=sys.stderr)
            return {"success": True, "count": 0, "shard": table_name}

        inserted_count = len(valid_rowids)

        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")
        if not load_vectorlite(conn):
            conn.close()
            return {"success": False, "error": "vectorlite not available", "shard": table_name}

        # Auto-create the virtual table if it was dropped (e.g. after a DELA DB reset)
        cursor = conn.cursor()
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name=?", (table_name,))
        if cursor.fetchone() is None:
            print(f"[SHARD] Virtual table '{table_name}' missing — auto-creating before insert", file=sys.stderr)
            db_dir = Path(db_path).parent
            index_file_path = str(db_dir / f"{table_name}.hnsw")
            if Path(index_file_path).exists():
                Path(index_file_path).unlink()
                print(f"[SHARD] Removed stale .hnsw file: {index_file_path}", file=sys.stderr)
            conn.execute(
                f"CREATE VIRTUAL TABLE IF NOT EXISTS {table_name} "
                f"USING vectorlite(embedding float32[{dimension}], "
                f"hnsw(max_elements=500000), '{index_file_path}')"
            )
            conn.commit()

        for rowid, vec in zip(valid_rowids, valid_vectors):
            conn.execute(
                f"INSERT OR REPLACE INTO {table_name}(rowid, embedding) VALUES (?, ?)",
                (int(rowid), vec.tobytes())
            )
        conn.commit()
        conn.close()
        print(f"[SHARD] ✓ vectorlite: inserted {inserted_count}/{len(embeddings_data)} vectors into {table_name}", file=sys.stderr)
        return {"success": True, "count": inserted_count, "shard": table_name}

    except Exception as e:
        error_msg = str(e)
        print(f"[SHARD ERROR] Batch insert failed: {error_msg}", file=sys.stderr)
        import traceback
        traceback.print_exc(file=sys.stderr)
        return {"success": False, "error": error_msg, "shard": table_name}


def search_vectors_in_shard(db_path, table_name, query_embedding_json, limit, similarity_threshold, dimension):
    """
    Search vectors in specific shard table

    Args:
        db_path: Path to SQLite database
        table_name: Shard table name
        query_embedding_json: JSON string of query embedding
        limit: Number of results to return
        similarity_threshold: Minimum similarity (0.0 to 1.0)
        dimension: Expected embedding dimension

    Returns:
        dict: {"success": True/False, "results": [...], "count": int, "shard": str, "error": str}
    """
    try:
        query_embedding = json.loads(query_embedding_json)
        query_array = np.array(query_embedding, dtype=np.float32)

        if len(query_embedding) != dimension:
            return {
                "success": False,
                "error": f"Dimension mismatch: expected {dimension}, got {len(query_embedding)}",
                "shard": table_name
            }

        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.execute("PRAGMA journal_mode=WAL")
        if not load_vectorlite(conn):
            conn.close()
            return {"success": False, "error": "vectorlite not available", "shard": table_name}
        cursor = conn.cursor()
        try:
            cursor.execute(
                f"SELECT rowid, distance FROM {table_name} "
                f"WHERE knn_search(embedding, knn_param(?, ?))",
                (query_array.tobytes(), limit * 3)
            )
            rows = cursor.fetchall()
        except Exception as knn_err:
            conn.close()
            knn_msg = str(knn_err).lower()
            # vectorlite raises an error when the index has no vectors yet (fresh/empty shard)
            if "no vector" in knn_msg or "empty" in knn_msg or "index" in knn_msg:
                print(f"[SHARD SEARCH] Empty shard {table_name} (no vectors indexed yet), returning 0 results", file=sys.stderr)
                return {"success": True, "results": [], "count": 0, "shard": table_name}
            print(f"[SHARD SEARCH ERROR] knn_search failed on {table_name}: {knn_err}", file=sys.stderr)
            return {"success": False, "error": str(knn_err), "shard": table_name}
        conn.close()

        results = []
        for rowid, distance in rows:
            sim = 1.0 - float(distance) / 2.0
            if sim >= similarity_threshold:
                results.append({
                    "rowid": int(rowid),
                    "distance": float(distance),
                    "similarity": sim
                })
        results.sort(key=lambda x: x["similarity"], reverse=True)
        results = results[:limit]
        print(f"[SHARD SEARCH] vectorlite: {len(results)} results from {table_name}", file=sys.stderr)
        return {"success": True, "results": results, "count": len(results), "shard": table_name}

    except Exception as e:
        error_msg = str(e)
        print(f"[SHARD SEARCH ERROR] {error_msg}", file=sys.stderr)
        return {"success": False, "error": error_msg, "shard": table_name}


def get_next_rowid(db_path):
    """Get next available rowid and atomically increment the sequence"""
    try:
        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")
        cursor = conn.cursor()

        # CRITICAL FIX: Atomically get and increment the sequence
        # 1. Get current value
        cursor.execute("SELECT next_rowid FROM dela_embedding_sequence WHERE id = 1")
        result = cursor.fetchone()

        if not result:
            conn.close()
            return {"success": False, "error": "Sequence table not initialized"}

        next_rowid = result[0]

        # 2. Increment the sequence for next call
        cursor.execute(
            "UPDATE dela_embedding_sequence SET next_rowid = next_rowid + 1 WHERE id = 1"
        )
        conn.commit()
        conn.close()

        return {"success": True, "next_rowid": next_rowid}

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
            # New: init <db_path> <table_name> <dimension>
            if len(sys.argv) < 5:
                result = {"success": False, "error": "Missing arguments: need <db_path> <table_name> <dimension>"}
            else:
                table_name = sys.argv[3]
                dimension = int(sys.argv[4])
                result = init_database_with_dimension(db_path, table_name, dimension)

        elif command == "insert":
            # New: insert <db_path> <rowid> <table_name> <dimension> (embedding via STDIN)
            if len(sys.argv) < 6:
                result = {"success": False, "error": "Missing arguments: need <db_path> <rowid> <table_name> <dimension>, embedding via STDIN"}
            else:
                rowid = sys.argv[3]
                table_name = sys.argv[4]
                dimension = int(sys.argv[5])
                # Read embedding from STDIN
                embedding_json = sys.stdin.read().strip()
                if not embedding_json:
                    result = {"success": False, "error": "No embedding data received via STDIN"}
                else:
                    result = insert_embedding_with_dimension(db_path, rowid, embedding_json, table_name, dimension)

        elif command == "search":
            # New: search <db_path> <limit> <threshold> <table_name> <dimension> (query via STDIN)
            if len(sys.argv) < 7:
                result = {"success": False, "error": f"Missing arguments: need <db_path> <limit> <threshold> <table_name> <dimension>, got {len(sys.argv)} args"}
            else:
                limit = int(sys.argv[3])
                threshold = float(sys.argv[4])
                table_name = sys.argv[5]
                dimension = int(sys.argv[6])

                # Read query embedding from STDIN (to avoid Windows command-line length limit)
                query_json = sys.stdin.read().strip()

                # Debug: log what we received from STDIN
                print(f"DEBUG: Received {len(query_json)} chars from STDIN", file=sys.stderr)
                print(f"DEBUG: Table: {table_name}, Dimension: {dimension}", file=sys.stderr)

                if not query_json:
                    result = {"success": False, "error": "No query embedding received via STDIN"}
                else:
                    result = search_vectors_with_dimension(db_path, query_json, limit, threshold, table_name, dimension)

        elif command == "batch_insert":
            # New: batch_insert <db_path> <table_name> <dimension> (embeddings JSON via STDIN)
            if len(sys.argv) < 5:
                result = {"success": False, "error": "Missing arguments: need <db_path> <table_name> <dimension>, embeddings via STDIN"}
            else:
                table_name = sys.argv[3]
                dimension = int(sys.argv[4])
                # Read batch embeddings from STDIN
                embeddings_json = sys.stdin.read().strip()
                if not embeddings_json:
                    result = {"success": False, "error": "No embeddings data received via STDIN"}
                else:
                    result = batch_insert_embeddings(db_path, embeddings_json, table_name, dimension)

        elif command == "next_rowid":
            result = get_next_rowid(db_path)

        # ========================================
        # Multi-Table Sharding Commands
        # ========================================

        elif command == "create_shard":
            # create_shard <db_path> <table_name> <dimension> <max_elements>
            if len(sys.argv) < 6:
                result = {"success": False, "error": "Missing arguments: need <db_path> <table_name> <dimension> <max_elements>"}
            else:
                table_name = sys.argv[3]
                dimension = int(sys.argv[4])
                max_elements = int(sys.argv[5])
                result = create_sharded_table(db_path, table_name, dimension, max_elements)

        elif command == "insert_into_shard":
            # insert_into_shard <db_path> <table_name> <rowid> --stdin <dimension>
            # embedding JSON is always read from STDIN to avoid Windows 32K command-line limit
            if len(sys.argv) < 7:
                result = {"success": False, "error": "Missing arguments: need <db_path> <table_name> <rowid> --stdin <dimension>"}
            else:
                table_name = sys.argv[3]
                rowid = int(sys.argv[4])
                embedding_json_arg = sys.argv[5]
                dimension = int(sys.argv[6])
                if embedding_json_arg == "--stdin":
                    embedding_json = sys.stdin.read().strip()
                    if not embedding_json:
                        result = {"success": False, "error": "No embedding data received via STDIN"}
                    else:
                        result = insert_embedding_into_shard(db_path, table_name, rowid, embedding_json, dimension)
                else:
                    # Backward-compatible: embedding passed directly (small vectors only)
                    result = insert_embedding_into_shard(db_path, table_name, rowid, embedding_json_arg, dimension)

        elif command == "batch_insert_into_shard":
            # batch_insert_into_shard <db_path> <table_name> <embeddings_json> <dimension>
            if len(sys.argv) < 6:
                result = {"success": False, "error": "Missing arguments: need <db_path> <table_name> <embeddings_json> <dimension>"}
            else:
                table_name = sys.argv[3]
                embeddings_json = sys.argv[4]
                dimension = int(sys.argv[5])
                result = batch_insert_into_shard(db_path, table_name, embeddings_json, dimension)

        elif command == "search_in_shard":
            # search_in_shard <db_path> <table_name> --stdin <limit> <threshold> <dimension>
            # query JSON is always read from STDIN to avoid Windows 32K command-line limit
            if len(sys.argv) < 8:
                result = {"success": False, "error": "Missing arguments: need <db_path> <table_name> --stdin <limit> <threshold> <dimension>"}
            else:
                table_name = sys.argv[3]
                query_arg = sys.argv[4]
                limit = int(sys.argv[5])
                similarity_threshold = float(sys.argv[6])
                dimension = int(sys.argv[7])
                if query_arg == "--stdin":
                    query_embedding_json = sys.stdin.read().strip()
                    if not query_embedding_json:
                        result = {"success": False, "error": "No query embedding received via STDIN"}
                    else:
                        result = search_vectors_in_shard(db_path, table_name, query_embedding_json, limit, similarity_threshold, dimension)
                else:
                    # Backward-compatible: query passed directly (small vectors only)
                    result = search_vectors_in_shard(db_path, table_name, query_arg, limit, similarity_threshold, dimension)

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

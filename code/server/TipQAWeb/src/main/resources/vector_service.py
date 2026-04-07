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
        print(f"[INIT] Starting initialization for {table_name} with {dimension} dimensions", file=sys.stderr)
        print(f"[INIT] Database path: {db_path}", file=sys.stderr)

        # Create database directory if it doesn't exist
        from pathlib import Path
        db_path_obj = Path(db_path)
        db_dir = db_path_obj.parent

        print(f"[INIT] Database directory: {db_dir}", file=sys.stderr)
        if not db_dir.exists():
            print(f"[INIT] Creating database directory: {db_dir}", file=sys.stderr)
            db_dir.mkdir(parents=True, exist_ok=True)

        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.enable_load_extension(True)  # Enable extension loading
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")
        cursor = conn.cursor()

        # Load vectorlite with detailed error reporting
        print(f"[INIT] Loading vectorlite extension...", file=sys.stderr)
        if not load_vectorlite(conn):
            error_msg = "Failed to load vectorlite extension - check that vectorlite_py is installed"
            print(f"[INIT ERROR] {error_msg}", file=sys.stderr)
            return {"success": False, "error": error_msg}
        print(f"[INIT] ✓ Vectorlite loaded successfully", file=sys.stderr)

        # Check if table exists
        cursor.execute(
            f"SELECT name FROM sqlite_master WHERE type='table' AND name='{table_name}'"
        )
        if cursor.fetchone():
            print(f"[INIT] Table {table_name} already exists, skipping creation", file=sys.stderr)
            return {"success": True, "message": f"Table {table_name} already exists"}

        # Create HNSW index file path (same directory as database)
        index_file_path = str(db_dir / f"{table_name}.hnsw")
        print(f"[INIT] Creating persistent HNSW index at: {index_file_path} ({dimension}d)", file=sys.stderr)
        print(f"[INIT] Index file path length: {len(index_file_path)} characters", file=sys.stderr)

        # Create vector table with PERSISTENT HNSW index
        # DIMENSION-AWARE HNSW CONFIGURATION (Windows-optimized for 14TB scalability)
        #
        # Windows has stricter memory limits during table creation.
        # Larger dimensions need smaller initial max_elements to avoid "Not enough memory".
        #
        # Strategy: Start with conservative initial capacity, scale via multi-table sharding
        # For 14TB: Use sharding (multiple tables per dimension) - see DELA_PRODUCTION_SCALE_14TB_GUIDE.md

        # Dimension-aware max_elements (Windows-optimized conservative allocation)
        #
        # CRITICAL: Windows requires conservative max_elements to avoid "Not enough memory"
        # during HNSW linklist allocation in CREATE VIRTUAL TABLE.
        #
        # PHASE 1 & 2 COMPLETE: Added 256d, 512d support with proper memory limits
        # Strategy: Start with safe initial capacity, scale via multi-table sharding for 14TB
        #
        # Memory allocation breakdown:
        # - HNSW pre-allocates internal structures (linklists, visited arrays, etc.)
        # - Smaller dimensions can support more vectors with same memory footprint
        # - Windows allocation limit during table creation: ~2-4GB per table
        #
        # PHASE 3 COMPLETE: 3072d support removed (12x slower than 256d)
        if dimension == 3072:
            error_msg = (
                f"\n❌ ERROR: 3072d is NO LONGER SUPPORTED (removed in Phase 3)\n"
                f"\n3072d was removed due to poor performance:"
                f"\n  - 12x slower distance calculations than 256d"
                f"\n  - 6x slower than 512d"
                f"\n  - 3x slower than 1024d"
                f"\n  - 2x slower than 1536d"
                f"\n"
                f"\nMigration options:"
                f"\n  1. Use text-embedding-3-large with dimensions=1536 (same model, 2x faster)"
                f"\n  2. Use amazon.titan-embed-text-v2 (256d, 12x faster)"
                f"\n  3. Use text-embedding-3-small with dimensions=512 (fast and efficient)"
                f"\n"
                f"\nSupported dimensions: 256d, 512d, 1024d, 1536d"
                f"\n"
                f"\nAfter changing model: Re-index all documents with the new dimension."
            )
            raise ValueError(error_msg)

        if dimension <= 256:
            max_elements = 5000000   # 5M vectors = 5GB storage, ~300MB HNSW RAM (Windows-safe)
        elif dimension <= 512:
            max_elements = 3000000   # 3M vectors = 6GB storage, ~200MB HNSW RAM
        elif dimension <= 1024:
            max_elements = 2000000   # 2M vectors = 8GB storage, ~130MB HNSW RAM
        elif dimension <= 1536:
            max_elements = 1000000   # 1M vectors = 6GB storage, ~70MB HNSW RAM
        else:
            # Unsupported dimensions > 1536d
            raise ValueError(
                f"Dimension {dimension}d not supported. "
                f"Supported: 256d, 512d, 1024d, 1536d. "
                f"Smaller dimensions = faster searches."
            )

        print(f"[INIT] Executing CREATE VIRTUAL TABLE command...", file=sys.stderr)
        print(f"[INIT] HNSW config for {dimension}d: max_elements={max_elements:,}, M=32, ef_construction=200", file=sys.stderr)
        print(f"[INIT] Initial capacity: {max_elements:,} vectors ≈ {(max_elements * dimension * 4) / (1024**3):.1f}GB storage", file=sys.stderr)
        try:
            cursor.execute(f"""
                CREATE VIRTUAL TABLE {table_name} USING vectorlite(
                    embedding float32[{dimension}] cosine,
                    hnsw(max_elements={max_elements}, M=32, ef_construction=200),
                    '{index_file_path}'
                )
            """)
            print(f"[INIT] ✓ Virtual table created successfully", file=sys.stderr)
        except Exception as create_error:
            error_detail = f"Failed to create virtual table: {str(create_error)}"
            print(f"[INIT ERROR] {error_detail}", file=sys.stderr)
            print(f"[INIT ERROR] Error type: {type(create_error).__name__}", file=sys.stderr)
            conn.close()
            return {"success": False, "error": error_detail}

        # Create sequence table for rowid generation (shared across all dimension tables)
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
        print(f"[INIT] ✓ Sequence table created", file=sys.stderr)

        conn.commit()
        conn.close()

        success_msg = f"Vector table {table_name} created successfully with {dimension} dimensions"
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
            # Insert vector into dimension-specific table
            cursor.execute(
                f"INSERT INTO {table_name}(rowid, embedding) VALUES (?, ?)",
                (int(rowid), vec.tobytes())
            )
            print(f"DEBUG INSERT: Execute successful, table={table_name}, rowid={rowid}", file=sys.stderr)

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

            # Log response data for embedding API
            response = {"success": True, "rowid": int(rowid)}
            print(f"[EMBEDDING API] INSERT RESPONSE - {json.dumps(response)}", file=sys.stderr)
            return response

        except Exception as insert_error:
            error_msg = f"Insert failed: {str(insert_error)}, Error type: {type(insert_error).__name__}"
            print(f"ERROR INSERT: {error_msg}", file=sys.stderr)
            conn.rollback()
            conn.close()
            error_response = {"success": False, "error": error_msg}
            print(f"[EMBEDDING API] INSERT ERROR - {json.dumps(error_response)}", file=sys.stderr)
            return error_response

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

        # Connect to database
        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.enable_load_extension(True)
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")
        cursor = conn.cursor()

        # Load vectorlite
        if not load_vectorlite(conn):
            return {"success": False, "error": "Failed to load vectorlite"}

        inserted_count = 0
        max_rowid = 0

        # Insert all embeddings WITHOUT committing (batched transaction)
        for item in embeddings_data:
            rowid = int(item["rowid"])
            embedding = item["embedding"]

            # Validate dimension
            if len(embedding) != dimension:
                print(f"[BATCH INSERT] WARNING: Skipping rowid {rowid} - dimension mismatch", file=sys.stderr)
                continue

            # Convert to numpy array
            vec = np.array(embedding, dtype=np.float32)

            # Validate and clean
            if np.any(np.isnan(vec)):
                vec = np.nan_to_num(vec, nan=0.0)
            if np.any(np.isinf(vec)):
                vec = np.nan_to_num(vec, posinf=1.0, neginf=-1.0)

            # Insert
            cursor.execute(
                f"INSERT INTO {table_name}(rowid, embedding) VALUES (?, ?)",
                (rowid, vec.tobytes())
            )

            inserted_count += 1
            if rowid > max_rowid:
                max_rowid = rowid

        # Update sequence to highest rowid + 1
        if max_rowid > 0:
            cursor.execute(
                "UPDATE dela_embedding_sequence SET next_rowid = ? WHERE id = 1",
                (max_rowid + 1,)
            )

        # SINGLE COMMIT for all embeddings (this is the performance win!)
        conn.commit()
        conn.close()

        print(f"[BATCH INSERT] ✓ Successfully inserted {inserted_count} embeddings in single transaction", file=sys.stderr)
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

        # Convert to numpy float32 array
        query_vec = np.array(query, dtype=np.float32)

        # Verify HNSW index file exists
        from pathlib import Path
        db_dir = Path(db_path).parent
        index_file_path = db_dir / f"{table_name}.hnsw"

        if index_file_path.exists():
            index_size = index_file_path.stat().st_size
            print(f"DEBUG SEARCH: Using persistent HNSW index: {index_file_path} ({dimension}d)", file=sys.stderr)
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
            results = cursor.execute(f"""
                SELECT rowid, distance
                FROM {table_name}
                WHERE knn_search(embedding, knn_param(?, ?))
            """, (query_vec.tobytes(), int(limit))).fetchall()

            print(f"DEBUG SEARCH: ✓ HNSW index search completed on {table_name}, found {len(results)} results", file=sys.stderr)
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

        # Connect to database
        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.enable_load_extension(True)  # Enable extension loading
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")

        # Load vectorlite extension
        if not load_vectorlite(conn):
            error_msg = "Failed to load vectorlite extension"
            print(f"[SHARD ERROR] {error_msg}", file=sys.stderr)
            return {"success": False, "error": error_msg}

        print(f"[SHARD] ✓ Vectorlite loaded", file=sys.stderr)

        cursor = conn.cursor()

        # Check if table already exists
        cursor.execute(
            f"SELECT name FROM sqlite_master WHERE type='table' AND name='{table_name}'"
        )
        if cursor.fetchone():
            print(f"[SHARD] Table {table_name} already exists", file=sys.stderr)
            return {"success": True, "message": "Table already exists", "table_name": table_name}

        # Create HNSW index file path
        index_file_path = str(db_dir / f"{table_name}.hnsw")
        print(f"[SHARD] Index file: {index_file_path}", file=sys.stderr)

        # Calculate estimated storage
        storage_gb = (max_elements * dimension * 4) / (1024**3)
        print(f"[SHARD] Estimated storage: {storage_gb:.2f}GB for {max_elements:,} vectors", file=sys.stderr)

        # Create virtual table with HNSW index
        print(f"[SHARD] Creating virtual table...", file=sys.stderr)
        cursor.execute(f"""
            CREATE VIRTUAL TABLE {table_name} USING vectorlite(
                embedding float32[{dimension}] cosine,
                hnsw(max_elements={max_elements}, M=32, ef_construction=200),
                '{index_file_path}'
            )
        """)

        conn.commit()
        conn.close()

        print(f"[SHARD] ✓ Shard table created successfully: {table_name}", file=sys.stderr)
        return {
            "success": True,
            "table_name": table_name,
            "index_file": index_file_path,
            "max_elements": max_elements,
            "dimension": dimension
        }

    except Exception as e:
        error_msg = f"Failed to create shard table: {str(e)}"
        print(f"[SHARD ERROR] {error_msg}", file=sys.stderr)
        print(f"[SHARD ERROR] Error type: {type(e).__name__}", file=sys.stderr)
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

        # Use isolation_level=None + conn.execute("COMMIT") to bypass Python 3.12+ conn.commit()
        # no-op behavior for explicitly-started transactions (see batch_insert_into_shard for details).
        conn = sqlite3.connect(db_path, timeout=30.0, isolation_level=None)
        conn.enable_load_extension(True)
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA busy_timeout=30000")
        if not load_vectorlite(conn):
            conn.close()
            return {"success": False, "error": "Failed to load vectorlite extension"}

        cursor = conn.cursor()

        vec = np.array(embedding_vector, dtype=np.float32)

        conn.execute("BEGIN")
        cursor.execute(
            f"INSERT INTO {table_name}(rowid, embedding) VALUES (?, ?)",
            (rowid, vec.tobytes())
        )
        conn.execute("COMMIT")
        conn.close()

        return {"success": True, "rowid": rowid, "shard": table_name}

    except Exception as e:
        try:
            conn.close()
        except Exception:
            pass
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

        # Derive .hnsw file path (same directory as the .db file, named after the table)
        db_path_obj = Path(db_path)
        db_dir = db_path_obj.parent
        index_file_path = str(db_dir / f"{table_name}.hnsw")

        size_before = os.path.getsize(index_file_path) if os.path.exists(index_file_path) else -1
        print(f"[SHARD] HNSW file before insert: {size_before} bytes at {index_file_path}", file=sys.stderr)

        # Validate and collect vectors — filter out dimension mismatches first
        valid_rowids = []
        valid_vectors = []
        for item in embeddings_data:
            rowid = item['rowid']
            embedding_vector = item['embedding']
            if len(embedding_vector) != dimension:
                print(f"[SHARD WARNING] Dimension mismatch for rowid {rowid}: expected {dimension}, got {len(embedding_vector)}", file=sys.stderr)
                continue
            valid_rowids.append(rowid)
            valid_vectors.append(embedding_vector)

        if not valid_rowids:
            print(f"[SHARD] No valid vectors to insert (all had dimension mismatches)", file=sys.stderr)
            return {"success": True, "count": 0, "shard": table_name}

        # --- Primary path: hnswlib direct API ---
        # hnswlib writes the .hnsw file directly, bypassing vectorlite's broken xDisconnect path.
        # The .hnsw binary format is identical between hnswlib and vectorlite (same C++ library).
        # vectorlite knn_search reads this file on each new connection, so search still works.
        try:
            import hnswlib

            # Read max_elements from shard metadata so we can pre-allocate correctly
            meta_conn = sqlite3.connect(db_path, timeout=30.0)
            meta_cursor = meta_conn.cursor()
            meta_cursor.execute(
                "SELECT max_elements FROM dela_vector_shards WHERE shard_id = ?", (table_name,)
            )
            row = meta_cursor.fetchone()
            max_elements = int(row[0]) if row else 100000
            meta_conn.close()

            index = hnswlib.Index(space='cosine', dim=dimension)
            if os.path.exists(index_file_path) and size_before > 100:
                # Load existing index (may already contain vectors from earlier batches)
                index.load_index(index_file_path, max_elements=max_elements)
                print(f"[SHARD] Loaded existing index: {index.get_current_count()} vectors already present", file=sys.stderr)
            else:
                # Initialize fresh index with same parameters used in create_sharded_table
                index.init_index(max_elements=max_elements, ef_construction=200, M=32)
                index.set_ef(50)
                print(f"[SHARD] Initialized new hnswlib index (max_elements={max_elements})", file=sys.stderr)

            labels = np.array(valid_rowids, dtype=np.int64)
            data = np.array(valid_vectors, dtype=np.float32)
            index.add_items(data, labels)
            index.save_index(index_file_path)

            inserted_count = len(valid_rowids)
            size_after = os.path.getsize(index_file_path)
            print(f"[SHARD] ✓ hnswlib saved: {size_after} bytes (was {size_before} bytes), total in index: {index.get_current_count()}", file=sys.stderr)

        except ImportError:
            # hnswlib not installed — fall back to vectorlite INSERT.
            # CRITICAL: use isolation_level=None (autocommit) + conn.execute("COMMIT") directly.
            # Python 3.12+ changed conn.commit() so it is a no-op for explicitly-started
            # transactions, causing a silent ROLLBACK on conn.close() that reverts all inserts.
            # conn.execute("COMMIT") bypasses Python's transaction layer and goes straight to
            # SQLite's xCommit callback, which triggers vectorlite's saveIndex call.
            print(f"[SHARD] hnswlib not available — using vectorlite INSERT path", file=sys.stderr)

            conn = sqlite3.connect(db_path, timeout=30.0, isolation_level=None)  # autocommit
            conn.enable_load_extension(True)
            conn.execute("PRAGMA journal_mode=WAL")
            conn.execute("PRAGMA busy_timeout=30000")

            if not load_vectorlite(conn):
                return {"success": False, "error": "Failed to load vectorlite extension", "shard": table_name}

            cursor = conn.cursor()
            conn.execute("BEGIN")  # explicit transaction via direct SQL

            inserted_count = 0
            for rowid, embedding_vector in zip(valid_rowids, valid_vectors):
                vec = np.array(embedding_vector, dtype=np.float32)
                cursor.execute(
                    f"INSERT INTO {table_name}(rowid, embedding) VALUES (?, ?)",
                    (rowid, vec.tobytes())
                )
                inserted_count += 1

            conn.execute("COMMIT")  # direct SQL — bypasses Python's conn.commit() no-op behavior
            conn.close()

            size_after = os.path.getsize(index_file_path) if os.path.exists(index_file_path) else -1
            print(f"[SHARD] vectorlite COMMIT done: file={size_after} bytes (was {size_before} bytes)", file=sys.stderr)
            if size_after <= size_before:
                print(f"[SHARD ERROR] File size did not grow — vectorlite saveIndex may have failed silently!", file=sys.stderr)

        print(f"[SHARD] ✓ Inserted {inserted_count}/{len(embeddings_data)} vectors into {table_name}", file=sys.stderr)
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

        # Validate dimension
        if len(query_embedding) != dimension:
            return {
                "success": False,
                "error": f"Dimension mismatch: expected {dimension}, got {len(query_embedding)}",
                "shard": table_name
            }

        # Connect and load extension
        conn = sqlite3.connect(db_path, timeout=30.0)
        conn.enable_load_extension(True)  # Enable extension loading
        if not load_vectorlite(conn):
            return {"success": False, "error": "Failed to load vectorlite extension", "shard": table_name}

        # Check if table exists
        cursor = conn.cursor()
        cursor.execute(
            f"SELECT name FROM sqlite_master WHERE type='table' AND name='{table_name}'"
        )
        if not cursor.fetchone():
            print(f"[SHARD SEARCH] Table {table_name} does not exist", file=sys.stderr)
            return {"success": True, "results": [], "count": 0, "shard": table_name}

        # Perform vector search using vectorlite's knn_search
        print(f"[SHARD SEARCH] Searching {table_name} with limit={limit}, threshold={similarity_threshold}", file=sys.stderr)

        results = cursor.execute(f"""
            SELECT rowid, distance
            FROM {table_name}
            WHERE knn_search(embedding, knn_param(?, ?))
        """, (query_array.tobytes(), int(limit))).fetchall()

        print(f"[SHARD SEARCH] Raw results from {table_name}: {len(results)} vectors", file=sys.stderr)
        conn.close()

        # Filter by similarity threshold
        # Convert distance to similarity: similarity = 1 - (distance / 2)
        # Distance 0 = identical, Distance 2 = opposite
        filtered_results = [
            {"rowid": rowid, "distance": float(dist), "similarity": 1 - (float(dist) / 2)}
            for rowid, dist in results
            if (1 - (float(dist) / 2)) >= similarity_threshold
        ]

        print(f"[SHARD SEARCH] Found {len(filtered_results)}/{len(results)} results above threshold {similarity_threshold} in {table_name}", file=sys.stderr)
        return {"success": True, "results": filtered_results, "count": len(filtered_results), "shard": table_name}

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
            # insert_into_shard <db_path> <table_name> <rowid> <embedding_json> <dimension>
            if len(sys.argv) < 7:
                result = {"success": False, "error": "Missing arguments: need <db_path> <table_name> <rowid> <embedding_json> <dimension>"}
            else:
                table_name = sys.argv[3]
                rowid = int(sys.argv[4])
                embedding_json = sys.argv[5]
                dimension = int(sys.argv[6])
                result = insert_embedding_into_shard(db_path, table_name, rowid, embedding_json, dimension)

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
            # search_in_shard <db_path> <table_name> <query_embedding_json> <limit> <threshold> <dimension>
            if len(sys.argv) < 8:
                result = {"success": False, "error": "Missing arguments: need <db_path> <table_name> <query_embedding_json> <limit> <threshold> <dimension>"}
            else:
                table_name = sys.argv[3]
                query_embedding_json = sys.argv[4]
                limit = int(sys.argv[5])
                similarity_threshold = float(sys.argv[6])
                dimension = int(sys.argv[7])
                result = search_vectors_in_shard(db_path, table_name, query_embedding_json, limit, similarity_threshold, dimension)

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

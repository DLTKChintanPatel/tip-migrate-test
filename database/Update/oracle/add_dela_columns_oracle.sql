-- ============================================================================
-- Script  : add_dela_enabled_column_oracle.sql
-- Purpose : Add all DELA AI Assistant columns to G_SETUP table
-- Database: Oracle (run in Oracle SQL Developer or SQL*Plus - NOT in SSMS)
-- Date    : 2026-02-24
-- Matches : database/Update/sqlserver/add_dela_columns_sqlserver.sql
--
-- HOW TO RUN:
--   Option A - Oracle SQL Developer:
--     1. Connect to the target schema
--     2. Open this file (File > Open)
--     3. Press F5 (Run Script) -- NOT F9 (Run Statement)
--        F5 executes the full script including PL/SQL blocks and SET commands
--     4. Check the Script Output panel for results
--
--   Option B - SQL*Plus command line:
--     sqlplus user/password@//host:port/service @add_dela_enabled_column_oracle.sql
--
--   DO NOT run in SSMS (SQL Server Management Studio).
--   SSMS is a SQL Server tool and cannot parse Oracle PL/SQL syntax.
--   Every "Msg 155/156/102/195" error is SSMS rejecting Oracle keywords.
--
-- SAFETY:
--   Each column is individually guarded with an EXISTS check.
--   Re-running this script is always safe; existing columns are skipped.
--   All columns are nullable so existing row data is never at risk.
-- ============================================================================

SET SERVEROUTPUT ON SIZE UNLIMITED;

DECLARE

    -- -----------------------------------------------------------------------
    -- Local helper: ALTER TABLE only when the column does not already exist.
    -- -----------------------------------------------------------------------
    PROCEDURE add_col(p_column VARCHAR2, p_ddl VARCHAR2) IS
        v_count NUMBER;
    BEGIN
        SELECT COUNT(*)
          INTO v_count
          FROM USER_TAB_COLUMNS
         WHERE TABLE_NAME  = 'G_SETUP'
           AND COLUMN_NAME = UPPER(p_column);

        IF v_count = 0 THEN
            EXECUTE IMMEDIATE
                'ALTER TABLE G_SETUP ADD ' || p_column || ' ' || p_ddl;
            DBMS_OUTPUT.PUT_LINE('  [ADDED]   ' || RPAD(p_column, 42) || p_ddl);
        ELSE
            DBMS_OUTPUT.PUT_LINE('  [EXISTS]  ' || p_column || ' (skipped)');
        END IF;
    END add_col;

BEGIN

    DBMS_OUTPUT.PUT_LINE('============================================================');
    DBMS_OUTPUT.PUT_LINE('  DELA AI Assistant - G_SETUP column migration');
    DBMS_OUTPUT.PUT_LINE('  Schema : ' || USER);
    DBMS_OUTPUT.PUT_LINE('============================================================');
    DBMS_OUTPUT.PUT_LINE('');

    -- ------------------------------------------------------------------
    -- SQL Server equivalent  Oracle type used
    -- NVARCHAR(n)         --> VARCHAR2(n)
    -- INT                 --> NUMBER(10,0)
    -- DECIMAL(3,2)        --> NUMBER(3,2)
    -- BIT                 --> NUMBER(1,0)
    -- ------------------------------------------------------------------

    add_col('AI_AGENT_API_KEY',                  'VARCHAR2(500)');
    add_col('AI_AGENT_COMPLETION_DEPLOYMENT',     'VARCHAR2(200)');
    add_col('AI_AGENT_COMPLETION_MODEL',          'VARCHAR2(200)');
    add_col('AI_AGENT_CONNECTION_STATUS',         'VARCHAR2(50)');
    add_col('AI_AGENT_EMBEDDING_DEPLOYMENT',      'VARCHAR2(200)');
    add_col('AI_AGENT_EMBEDDING_MODEL',           'VARCHAR2(200)');
    add_col('AI_AGENT_EMBEDDING_RATE_LIMIT',      'NUMBER(10,0)');
    add_col('AI_AGENT_EMBEDDING_REQUEST_DELAY',   'NUMBER(10,0)');
    add_col('AI_AGENT_ENDPOINT',                  'VARCHAR2(1000)');
    add_col('AI_AGENT_MAX_TOKENS',                'NUMBER(10,0)');
    add_col('AI_AGENT_TEMPERATURE',               'NUMBER(3,2)');
    add_col('COMPLETION_API_KEY',                 'VARCHAR2(500)');
    add_col('COMPLETION_API_URL',                 'VARCHAR2(1000)');
    add_col('EMBEDDING_API_KEY',                  'VARCHAR2(500)');
    add_col('EMBEDDING_API_URL',                  'VARCHAR2(1000)');
    add_col('INDEX_START_DATE',                   'VARCHAR2(50)');    -- String in Java/HBM, NOT a date type
    add_col('INDEXING_OPTION',                    'VARCHAR2(20)');    -- HBM length=20
    add_col('DOCUMENT_TYPES',                     'VARCHAR2(500)');
    add_col('DELA_ENABLED',                       'NUMBER(1,0)');

    DBMS_OUTPUT.PUT_LINE('');

    -- Set safe defaults on rows where the new flag columns are NULL
    UPDATE G_SETUP SET DELA_ENABLED = 1 WHERE DELA_ENABLED IS NULL;
    COMMIT;

    DBMS_OUTPUT.PUT_LINE('  Defaults applied: DELA_ENABLED=1 for NULL rows.');
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('============================================================');
    DBMS_OUTPUT.PUT_LINE('  Migration completed. TIP Server should now start cleanly.');
    DBMS_OUTPUT.PUT_LINE('============================================================');

EXCEPTION
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('');
        DBMS_OUTPUT.PUT_LINE('ERROR: ' || SQLERRM);
        DBMS_OUTPUT.PUT_LINE('Fix the issue above and re-run; already-added columns');
        DBMS_OUTPUT.PUT_LINE('will be skipped automatically.');
        ROLLBACK;
        RAISE;
END;
/

-- ============================================================================
-- Verification: confirm all columns are now present
-- ============================================================================
SELECT
    COLUMN_NAME,
    DATA_TYPE,
    DATA_LENGTH,
    DATA_PRECISION,
    DATA_SCALE,
    NULLABLE
FROM USER_TAB_COLUMNS
WHERE TABLE_NAME = 'G_SETUP'
  AND COLUMN_NAME IN (
      'AI_AGENT_API_KEY',
      'AI_AGENT_COMPLETION_DEPLOYMENT',
      'AI_AGENT_COMPLETION_MODEL',
      'AI_AGENT_CONNECTION_STATUS',
      'AI_AGENT_EMBEDDING_DEPLOYMENT',
      'AI_AGENT_EMBEDDING_MODEL',
      'AI_AGENT_EMBEDDING_RATE_LIMIT',
      'AI_AGENT_EMBEDDING_REQUEST_DELAY',
      'AI_AGENT_ENDPOINT',
      'AI_AGENT_MAX_TOKENS',
      'AI_AGENT_TEMPERATURE',
      'COMPLETION_API_KEY',
      'COMPLETION_API_URL',
      'DELA_ENABLED',
      'DOCUMENT_TYPES',
      'EMBEDDING_API_KEY',
      'EMBEDDING_API_URL',
      'INDEX_START_DATE',
      'INDEXING_OPTION'
  )
ORDER BY COLUMN_NAME;

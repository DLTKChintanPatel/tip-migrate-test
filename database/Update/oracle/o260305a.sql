/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Ramesh Kumar
      date: 03/05/2026
  versions: 10.20
     issue: 2288695
      desc: Add all DELA AI Assistant columns to G_SETUP table
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o260305a';
  res := update_begin_step(filename, '10.20');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --		Put all SQL statements here
	  -- ----------------------------------------------------------------------

      -- G_SETUP: AI Agent Endpoint and Authentication --
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD AI_AGENT_ENDPOINT VARCHAR2(1000)';
        dbms_output.put_line('Column AI_AGENT_ENDPOINT added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column AI_AGENT_ENDPOINT already exists in G_SETUP');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD AI_AGENT_API_KEY VARCHAR2(500)';
        dbms_output.put_line('Column AI_AGENT_API_KEY added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column AI_AGENT_API_KEY already exists in G_SETUP');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD AI_AGENT_CONNECTION_STATUS VARCHAR2(50)';
        dbms_output.put_line('Column AI_AGENT_CONNECTION_STATUS added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column AI_AGENT_CONNECTION_STATUS already exists in G_SETUP');
      END;

      -- G_SETUP: Embedding Provider Configuration --
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD EMBEDDING_API_URL VARCHAR2(1000)';
        dbms_output.put_line('Column EMBEDDING_API_URL added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column EMBEDDING_API_URL already exists in G_SETUP');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD EMBEDDING_API_KEY VARCHAR2(500)';
        dbms_output.put_line('Column EMBEDDING_API_KEY added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column EMBEDDING_API_KEY already exists in G_SETUP');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD AI_AGENT_EMBEDDING_DEPLOYMENT VARCHAR2(200)';
        dbms_output.put_line('Column AI_AGENT_EMBEDDING_DEPLOYMENT added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column AI_AGENT_EMBEDDING_DEPLOYMENT already exists in G_SETUP');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD AI_AGENT_EMBEDDING_MODEL VARCHAR2(200)';
        dbms_output.put_line('Column AI_AGENT_EMBEDDING_MODEL added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column AI_AGENT_EMBEDDING_MODEL already exists in G_SETUP');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD AI_AGENT_EMBEDDING_RATE_LIMIT NUMBER(10,0)';
        dbms_output.put_line('Column AI_AGENT_EMBEDDING_RATE_LIMIT added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column AI_AGENT_EMBEDDING_RATE_LIMIT already exists in G_SETUP');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD AI_AGENT_EMBEDDING_REQUEST_DELAY NUMBER(10,0)';
        dbms_output.put_line('Column AI_AGENT_EMBEDDING_REQUEST_DELAY added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column AI_AGENT_EMBEDDING_REQUEST_DELAY already exists in G_SETUP');
      END;

      -- G_SETUP: Completion Provider Configuration --
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD COMPLETION_API_URL VARCHAR2(1000)';
        dbms_output.put_line('Column COMPLETION_API_URL added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column COMPLETION_API_URL already exists in G_SETUP');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD COMPLETION_API_KEY VARCHAR2(500)';
        dbms_output.put_line('Column COMPLETION_API_KEY added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column COMPLETION_API_KEY already exists in G_SETUP');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD AI_AGENT_COMPLETION_DEPLOYMENT VARCHAR2(200)';
        dbms_output.put_line('Column AI_AGENT_COMPLETION_DEPLOYMENT added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column AI_AGENT_COMPLETION_DEPLOYMENT already exists in G_SETUP');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD AI_AGENT_COMPLETION_MODEL VARCHAR2(200)';
        dbms_output.put_line('Column AI_AGENT_COMPLETION_MODEL added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column AI_AGENT_COMPLETION_MODEL already exists in G_SETUP');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD AI_AGENT_MAX_TOKENS NUMBER(10,0)';
        dbms_output.put_line('Column AI_AGENT_MAX_TOKENS added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column AI_AGENT_MAX_TOKENS already exists in G_SETUP');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD AI_AGENT_TEMPERATURE NUMBER(3,2)';
        dbms_output.put_line('Column AI_AGENT_TEMPERATURE added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column AI_AGENT_TEMPERATURE already exists in G_SETUP');
      END;

      -- G_SETUP: Document Indexing Configuration --
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD INDEXING_OPTION VARCHAR2(20)';
        dbms_output.put_line('Column INDEXING_OPTION added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column INDEXING_OPTION already exists in G_SETUP');
      END;

      -- INDEX_START_DATE: String in Java/HBM (e.g. "01/02/2025"), NOT a date type --
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD INDEX_START_DATE VARCHAR2(50)';
        dbms_output.put_line('Column INDEX_START_DATE added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column INDEX_START_DATE already exists in G_SETUP');
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD DOCUMENT_TYPES VARCHAR2(500)';
        dbms_output.put_line('Column DOCUMENT_TYPES added to G_SETUP');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column DOCUMENT_TYPES already exists in G_SETUP');
      END;

      -- G_SETUP: DELA Enable/Disable Flag --
      -- DELA_ENABLED defaults to 0: DELA is opt-in — admin must explicitly enable after configuring Python + AI keys.
      -- UPDATE via EXECUTE IMMEDIATE to avoid compile-time column resolution error
      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE G_SETUP ADD DELA_ENABLED NUMBER(1,0)';
        EXECUTE IMMEDIATE 'UPDATE G_SETUP SET DELA_ENABLED = 0 WHERE DELA_ENABLED IS NULL';
        dbms_output.put_line('Column DELA_ENABLED added to G_SETUP, all existing records set to 0 (disabled)');
        EXCEPTION
          WHEN column_exists THEN
            dbms_output.put_line('Column DELA_ENABLED already exists in G_SETUP');
      END;

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;

    end;
  End If;
END;
/

Exit;

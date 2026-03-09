/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Ramesh Kumar
      date: 03/05/2026
  versions: 10.20
     issue: 2536144
      desc: Create DMS_SYNC_STATUS table for tracking DMS to Vector DB sync batch job execution
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  v_count NUMBER;
BEGIN
  filename := 'o260305b';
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

      -- DMS_SYNC_STATUS --
      SELECT COUNT(*) INTO v_count FROM user_tables WHERE table_name = 'DMS_SYNC_STATUS';
      IF v_count = 0 THEN
        EXECUTE IMMEDIATE '
            CREATE TABLE DMS_SYNC_STATUS (
                ID                           NUMBER(10)    NOT NULL,
                JOB_NAME                     VARCHAR2(100) NOT NULL,
                JOB_EXECUTION_ID             NUMBER(19),
                SYNC_STATUS                  VARCHAR2(20)  NOT NULL,
                START_TIME                   TIMESTAMP,
                END_TIME                     TIMESTAMP,
                DURATION_SECONDS             NUMBER(10),
                TOTAL_DOCUMENTS_PROCESSED    NUMBER(10)    DEFAULT 0,
                SUCCESSFUL_DOCUMENTS         NUMBER(10)    DEFAULT 0,
                FAILED_DOCUMENTS             NUMBER(10)    DEFAULT 0,
                TOTAL_CHUNKS_CREATED         NUMBER(10)    DEFAULT 0,
                LAST_PROCESSED_DMSN          NUMBER(19),
                LAST_PROCESSED_BUSINESS_UNIT VARCHAR2(50),
                CHECKPOINT_FILE              VARCHAR2(255),
                ERROR_LOG_FILE               VARCHAR2(255),
                ERROR_MESSAGE                VARCHAR2(4000),
                CREATED_DATE                 TIMESTAMP     DEFAULT CURRENT_TIMESTAMP NOT NULL,
                CREATED_BY                   VARCHAR2(50)  DEFAULT ''SYSTEM'' NOT NULL,
                UPDATED_DATE                 TIMESTAMP,
                UPDATED_BY                   VARCHAR2(50),
                CONSTRAINT PK_DMS_SYNC_STATUS PRIMARY KEY (ID),
                CONSTRAINT CHK_SYNC_STATUS CHECK (SYNC_STATUS IN (''NOT_STARTED'', ''IN_PROGRESS'', ''COMPLETED'', ''FAILED'', ''CANCELLED''))
            )';
        dbms_output.put_line('Table DMS_SYNC_STATUS created');
      ELSE
        dbms_output.put_line('Table DMS_SYNC_STATUS already exists');
      END IF;

      -- DMS_SYNC_STATUS_SEQ --
      SELECT COUNT(*) INTO v_count FROM user_sequences WHERE sequence_name = 'DMS_SYNC_STATUS_SEQ';
      IF v_count = 0 THEN
        EXECUTE IMMEDIATE 'CREATE SEQUENCE DMS_SYNC_STATUS_SEQ START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE';
        dbms_output.put_line('Sequence DMS_SYNC_STATUS_SEQ created');
      ELSE
        dbms_output.put_line('Sequence DMS_SYNC_STATUS_SEQ already exists');
      END IF;

      -- Indexes --
      BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_DMS_SYNC_JOB_NAME ON DMS_SYNC_STATUS(JOB_NAME)';
        dbms_output.put_line('Index IDX_DMS_SYNC_JOB_NAME created');
        EXCEPTION
          WHEN OTHERS THEN
            IF SQLCODE = -955 THEN
              dbms_output.put_line('Index IDX_DMS_SYNC_JOB_NAME already exists');
            ELSE
              RAISE;
            END IF;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_DMS_SYNC_STATUS ON DMS_SYNC_STATUS(SYNC_STATUS)';
        dbms_output.put_line('Index IDX_DMS_SYNC_STATUS created');
        EXCEPTION
          WHEN OTHERS THEN
            IF SQLCODE = -955 THEN
              dbms_output.put_line('Index IDX_DMS_SYNC_STATUS already exists');
            ELSE
              RAISE;
            END IF;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'CREATE INDEX IDX_DMS_SYNC_START_TIME ON DMS_SYNC_STATUS(START_TIME)';
        dbms_output.put_line('Index IDX_DMS_SYNC_START_TIME created');
        EXCEPTION
          WHEN OTHERS THEN
            IF SQLCODE = -955 THEN
              dbms_output.put_line('Index IDX_DMS_SYNC_START_TIME already exists');
            ELSE
              RAISE;
            END IF;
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

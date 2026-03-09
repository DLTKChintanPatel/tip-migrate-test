/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Ramesh Kumar
      date: 03/05/2026
  versions: 10.20
     issue: 2536144
      desc: Create Spring Batch metadata tables required for batch job execution tracking
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  v_count NUMBER;
BEGIN
  filename := 'o260305c';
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

      -- BATCH_JOB_INSTANCE --
      SELECT COUNT(*) INTO v_count FROM user_tables WHERE table_name = 'BATCH_JOB_INSTANCE';
      IF v_count = 0 THEN
        EXECUTE IMMEDIATE '
            CREATE TABLE BATCH_JOB_INSTANCE (
                JOB_INSTANCE_ID NUMBER(19,0) NOT NULL PRIMARY KEY,
                VERSION         NUMBER(19,0),
                JOB_NAME        VARCHAR2(100) NOT NULL,
                JOB_KEY         VARCHAR2(32)  NOT NULL,
                CONSTRAINT JOB_INST_UN UNIQUE (JOB_NAME, JOB_KEY)
            )';
        dbms_output.put_line('Table BATCH_JOB_INSTANCE created');
      ELSE
        dbms_output.put_line('Table BATCH_JOB_INSTANCE already exists');
      END IF;

      -- BATCH_JOB_EXECUTION --
      SELECT COUNT(*) INTO v_count FROM user_tables WHERE table_name = 'BATCH_JOB_EXECUTION';
      IF v_count = 0 THEN
        EXECUTE IMMEDIATE '
            CREATE TABLE BATCH_JOB_EXECUTION (
                JOB_EXECUTION_ID NUMBER(19,0) NOT NULL PRIMARY KEY,
                VERSION          NUMBER(19,0),
                JOB_INSTANCE_ID  NUMBER(19,0) NOT NULL,
                CREATE_TIME      TIMESTAMP     NOT NULL,
                START_TIME       TIMESTAMP     DEFAULT NULL,
                END_TIME         TIMESTAMP     DEFAULT NULL,
                STATUS           VARCHAR2(10),
                EXIT_CODE        VARCHAR2(2500),
                EXIT_MESSAGE     VARCHAR2(2500),
                LAST_UPDATED     TIMESTAMP,
                CONSTRAINT JOB_INST_EXEC_FK FOREIGN KEY (JOB_INSTANCE_ID)
                    REFERENCES BATCH_JOB_INSTANCE(JOB_INSTANCE_ID)
            )';
        dbms_output.put_line('Table BATCH_JOB_EXECUTION created');
      ELSE
        dbms_output.put_line('Table BATCH_JOB_EXECUTION already exists');
      END IF;

      -- BATCH_JOB_EXECUTION_PARAMS --
      SELECT COUNT(*) INTO v_count FROM user_tables WHERE table_name = 'BATCH_JOB_EXECUTION_PARAMS';
      IF v_count = 0 THEN
        EXECUTE IMMEDIATE '
            CREATE TABLE BATCH_JOB_EXECUTION_PARAMS (
                JOB_EXECUTION_ID NUMBER(19,0) NOT NULL,
                PARAMETER_NAME   VARCHAR2(100) NOT NULL,
                PARAMETER_TYPE   VARCHAR2(100) NOT NULL,
                PARAMETER_VALUE  VARCHAR2(2500),
                IDENTIFYING      CHAR(1)       NOT NULL,
                CONSTRAINT JOB_EXEC_PARAMS_FK FOREIGN KEY (JOB_EXECUTION_ID)
                    REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
            )';
        dbms_output.put_line('Table BATCH_JOB_EXECUTION_PARAMS created');
      ELSE
        dbms_output.put_line('Table BATCH_JOB_EXECUTION_PARAMS already exists');
      END IF;

      -- BATCH_STEP_EXECUTION --
      SELECT COUNT(*) INTO v_count FROM user_tables WHERE table_name = 'BATCH_STEP_EXECUTION';
      IF v_count = 0 THEN
        EXECUTE IMMEDIATE '
            CREATE TABLE BATCH_STEP_EXECUTION (
                STEP_EXECUTION_ID  NUMBER(19,0) NOT NULL PRIMARY KEY,
                VERSION            NUMBER(19,0) NOT NULL,
                STEP_NAME          VARCHAR2(100) NOT NULL,
                JOB_EXECUTION_ID   NUMBER(19,0) NOT NULL,
                CREATE_TIME        TIMESTAMP     NOT NULL,
                START_TIME         TIMESTAMP     DEFAULT NULL,
                END_TIME           TIMESTAMP     DEFAULT NULL,
                STATUS             VARCHAR2(10),
                COMMIT_COUNT       NUMBER(19,0),
                READ_COUNT         NUMBER(19,0),
                FILTER_COUNT       NUMBER(19,0),
                WRITE_COUNT        NUMBER(19,0),
                READ_SKIP_COUNT    NUMBER(19,0),
                WRITE_SKIP_COUNT   NUMBER(19,0),
                PROCESS_SKIP_COUNT NUMBER(19,0),
                ROLLBACK_COUNT     NUMBER(19,0),
                EXIT_CODE          VARCHAR2(2500),
                EXIT_MESSAGE       VARCHAR2(2500),
                LAST_UPDATED       TIMESTAMP,
                CONSTRAINT JOB_EXEC_STEP_FK FOREIGN KEY (JOB_EXECUTION_ID)
                    REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
            )';
        dbms_output.put_line('Table BATCH_STEP_EXECUTION created');
      ELSE
        dbms_output.put_line('Table BATCH_STEP_EXECUTION already exists');
      END IF;

      -- BATCH_JOB_EXECUTION_CONTEXT --
      SELECT COUNT(*) INTO v_count FROM user_tables WHERE table_name = 'BATCH_JOB_EXECUTION_CONTEXT';
      IF v_count = 0 THEN
        EXECUTE IMMEDIATE '
            CREATE TABLE BATCH_JOB_EXECUTION_CONTEXT (
                JOB_EXECUTION_ID   NUMBER(19,0)  NOT NULL PRIMARY KEY,
                SHORT_CONTEXT      VARCHAR2(2500) NOT NULL,
                SERIALIZED_CONTEXT CLOB,
                CONSTRAINT JOB_EXEC_CTX_FK FOREIGN KEY (JOB_EXECUTION_ID)
                    REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
            )';
        dbms_output.put_line('Table BATCH_JOB_EXECUTION_CONTEXT created');
      ELSE
        dbms_output.put_line('Table BATCH_JOB_EXECUTION_CONTEXT already exists');
      END IF;

      -- BATCH_STEP_EXECUTION_CONTEXT --
      SELECT COUNT(*) INTO v_count FROM user_tables WHERE table_name = 'BATCH_STEP_EXECUTION_CONTEXT';
      IF v_count = 0 THEN
        EXECUTE IMMEDIATE '
            CREATE TABLE BATCH_STEP_EXECUTION_CONTEXT (
                STEP_EXECUTION_ID  NUMBER(19,0)  NOT NULL PRIMARY KEY,
                SHORT_CONTEXT      VARCHAR2(2500) NOT NULL,
                SERIALIZED_CONTEXT CLOB,
                CONSTRAINT STEP_EXEC_CTX_FK FOREIGN KEY (STEP_EXECUTION_ID)
                    REFERENCES BATCH_STEP_EXECUTION(STEP_EXECUTION_ID)
            )';
        dbms_output.put_line('Table BATCH_STEP_EXECUTION_CONTEXT created');
      ELSE
        dbms_output.put_line('Table BATCH_STEP_EXECUTION_CONTEXT already exists');
      END IF;

      -- Sequences --
      BEGIN
        EXECUTE IMMEDIATE 'CREATE SEQUENCE BATCH_JOB_SEQ START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE';
        dbms_output.put_line('Sequence BATCH_JOB_SEQ created');
        EXCEPTION
          WHEN OTHERS THEN
            IF SQLCODE = -955 THEN
              dbms_output.put_line('Sequence BATCH_JOB_SEQ already exists');
            ELSE
              RAISE;
            END IF;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'CREATE SEQUENCE BATCH_JOB_EXECUTION_SEQ START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE';
        dbms_output.put_line('Sequence BATCH_JOB_EXECUTION_SEQ created');
        EXCEPTION
          WHEN OTHERS THEN
            IF SQLCODE = -955 THEN
              dbms_output.put_line('Sequence BATCH_JOB_EXECUTION_SEQ already exists');
            ELSE
              RAISE;
            END IF;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'CREATE SEQUENCE BATCH_STEP_EXECUTION_SEQ START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE';
        dbms_output.put_line('Sequence BATCH_STEP_EXECUTION_SEQ created');
        EXCEPTION
          WHEN OTHERS THEN
            IF SQLCODE = -955 THEN
              dbms_output.put_line('Sequence BATCH_STEP_EXECUTION_SEQ already exists');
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

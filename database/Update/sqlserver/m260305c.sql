/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Ramesh Kumar
      date: 03/05/2026
  versions: 10.20
     issue: 2536144
      desc: Create Spring Batch metadata tables required for batch job execution tracking
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm260305c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
if @res = 1
Begin
  PRINT 'skipped ' + @filename
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	-- BATCH_JOB_INSTANCE --
	IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'BATCH_JOB_INSTANCE')
	begin
	  CREATE TABLE BATCH_JOB_INSTANCE (
	      JOB_INSTANCE_ID BIGINT        NOT NULL PRIMARY KEY,
	      VERSION         BIGINT,
	      JOB_NAME        NVARCHAR(100) NOT NULL,
	      JOB_KEY         NVARCHAR(32)  NOT NULL,
	      CONSTRAINT JOB_INST_UN UNIQUE (JOB_NAME, JOB_KEY)
	  );
	  PRINT 'Table BATCH_JOB_INSTANCE created'
	end
	else
	begin
	  PRINT 'Table BATCH_JOB_INSTANCE already exists'
	end;

	-- BATCH_JOB_EXECUTION --
	IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'BATCH_JOB_EXECUTION')
	begin
	  CREATE TABLE BATCH_JOB_EXECUTION (
	      JOB_EXECUTION_ID BIGINT        NOT NULL PRIMARY KEY,
	      VERSION          BIGINT,
	      JOB_INSTANCE_ID  BIGINT        NOT NULL,
	      CREATE_TIME      DATETIME2     NOT NULL,
	      START_TIME       DATETIME2     DEFAULT NULL,
	      END_TIME         DATETIME2     DEFAULT NULL,
	      STATUS           NVARCHAR(10),
	      EXIT_CODE        NVARCHAR(2500),
	      EXIT_MESSAGE     NVARCHAR(2500),
	      LAST_UPDATED     DATETIME2,
	      CONSTRAINT JOB_INST_EXEC_FK FOREIGN KEY (JOB_INSTANCE_ID)
	          REFERENCES BATCH_JOB_INSTANCE(JOB_INSTANCE_ID)
	  );
	  PRINT 'Table BATCH_JOB_EXECUTION created'
	end
	else
	begin
	  PRINT 'Table BATCH_JOB_EXECUTION already exists'
	end;

	-- BATCH_JOB_EXECUTION_PARAMS --
	IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'BATCH_JOB_EXECUTION_PARAMS')
	begin
	  CREATE TABLE BATCH_JOB_EXECUTION_PARAMS (
	      JOB_EXECUTION_ID BIGINT        NOT NULL,
	      PARAMETER_NAME   NVARCHAR(100) NOT NULL,
	      PARAMETER_TYPE   NVARCHAR(100) NOT NULL,
	      PARAMETER_VALUE  NVARCHAR(2500),
	      IDENTIFYING      CHAR(1)       NOT NULL,
	      CONSTRAINT JOB_EXEC_PARAMS_FK FOREIGN KEY (JOB_EXECUTION_ID)
	          REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
	  );
	  PRINT 'Table BATCH_JOB_EXECUTION_PARAMS created'
	end
	else
	begin
	  PRINT 'Table BATCH_JOB_EXECUTION_PARAMS already exists'
	end;

	-- BATCH_STEP_EXECUTION --
	IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'BATCH_STEP_EXECUTION')
	begin
	  CREATE TABLE BATCH_STEP_EXECUTION (
	      STEP_EXECUTION_ID BIGINT        NOT NULL PRIMARY KEY,
	      VERSION           BIGINT        NOT NULL,
	      STEP_NAME         NVARCHAR(100) NOT NULL,
	      JOB_EXECUTION_ID  BIGINT        NOT NULL,
	      CREATE_TIME       DATETIME2     NOT NULL,
	      START_TIME        DATETIME2     DEFAULT NULL,
	      END_TIME          DATETIME2     DEFAULT NULL,
	      STATUS            NVARCHAR(10),
	      COMMIT_COUNT      BIGINT,
	      READ_COUNT        BIGINT,
	      FILTER_COUNT      BIGINT,
	      WRITE_COUNT       BIGINT,
	      READ_SKIP_COUNT   BIGINT,
	      WRITE_SKIP_COUNT  BIGINT,
	      PROCESS_SKIP_COUNT BIGINT,
	      ROLLBACK_COUNT    BIGINT,
	      EXIT_CODE         NVARCHAR(2500),
	      EXIT_MESSAGE      NVARCHAR(2500),
	      LAST_UPDATED      DATETIME2,
	      CONSTRAINT JOB_EXEC_STEP_FK FOREIGN KEY (JOB_EXECUTION_ID)
	          REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
	  );
	  PRINT 'Table BATCH_STEP_EXECUTION created'
	end
	else
	begin
	  PRINT 'Table BATCH_STEP_EXECUTION already exists'
	end;

	-- BATCH_JOB_EXECUTION_CONTEXT --
	IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'BATCH_JOB_EXECUTION_CONTEXT')
	begin
	  CREATE TABLE BATCH_JOB_EXECUTION_CONTEXT (
	      JOB_EXECUTION_ID   BIGINT        NOT NULL PRIMARY KEY,
	      SHORT_CONTEXT      NVARCHAR(2500) NOT NULL,
	      SERIALIZED_CONTEXT NVARCHAR(MAX),
	      CONSTRAINT JOB_EXEC_CTX_FK FOREIGN KEY (JOB_EXECUTION_ID)
	          REFERENCES BATCH_JOB_EXECUTION(JOB_EXECUTION_ID)
	  );
	  PRINT 'Table BATCH_JOB_EXECUTION_CONTEXT created'
	end
	else
	begin
	  PRINT 'Table BATCH_JOB_EXECUTION_CONTEXT already exists'
	end;

	-- BATCH_STEP_EXECUTION_CONTEXT --
	IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'BATCH_STEP_EXECUTION_CONTEXT')
	begin
	  CREATE TABLE BATCH_STEP_EXECUTION_CONTEXT (
	      STEP_EXECUTION_ID  BIGINT         NOT NULL PRIMARY KEY,
	      SHORT_CONTEXT      NVARCHAR(2500) NOT NULL,
	      SERIALIZED_CONTEXT NVARCHAR(MAX),
	      CONSTRAINT STEP_EXEC_CTX_FK FOREIGN KEY (STEP_EXECUTION_ID)
	          REFERENCES BATCH_STEP_EXECUTION(STEP_EXECUTION_ID)
	  );
	  PRINT 'Table BATCH_STEP_EXECUTION_CONTEXT created'
	end
	else
	begin
	  PRINT 'Table BATCH_STEP_EXECUTION_CONTEXT already exists'
	end;

	-- Sequences for ID generation --
	IF NOT EXISTS (SELECT * FROM sys.sequences WHERE name = 'BATCH_JOB_SEQ')
	begin
	  CREATE SEQUENCE BATCH_JOB_SEQ START WITH 1 INCREMENT BY 1 NO CACHE;
	  PRINT 'Sequence BATCH_JOB_SEQ created'
	end
	else
	begin
	  PRINT 'Sequence BATCH_JOB_SEQ already exists'
	end;

	IF NOT EXISTS (SELECT * FROM sys.sequences WHERE name = 'BATCH_JOB_EXECUTION_SEQ')
	begin
	  CREATE SEQUENCE BATCH_JOB_EXECUTION_SEQ START WITH 1 INCREMENT BY 1 NO CACHE;
	  PRINT 'Sequence BATCH_JOB_EXECUTION_SEQ created'
	end
	else
	begin
	  PRINT 'Sequence BATCH_JOB_EXECUTION_SEQ already exists'
	end;

	IF NOT EXISTS (SELECT * FROM sys.sequences WHERE name = 'BATCH_STEP_EXECUTION_SEQ')
	begin
	  CREATE SEQUENCE BATCH_STEP_EXECUTION_SEQ START WITH 1 INCREMENT BY 1 NO CACHE;
	  PRINT 'Sequence BATCH_STEP_EXECUTION_SEQ created'
	end
	else
	begin
	  PRINT 'Sequence BATCH_STEP_EXECUTION_SEQ already exists'
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

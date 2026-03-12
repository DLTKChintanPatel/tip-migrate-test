/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Ramesh Kumar
      date: 03/05/2026
  versions: 10.20
     issue: 2536144
      desc: Create DMS_SYNC_STATUS table for tracking DMS to Vector DB sync batch job execution
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm260305b'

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

	-- DMS_SYNC_STATUS --
	IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'DMS_SYNC_STATUS')
	begin
	  CREATE TABLE DMS_SYNC_STATUS (
	      ID                           INT IDENTITY(1,1) NOT NULL,
	      JOB_NAME                     NVARCHAR(100)     NOT NULL,
	      JOB_EXECUTION_ID             BIGINT,
	      SYNC_STATUS                  NVARCHAR(20)      NOT NULL,
	      START_TIME                   DATETIME2,
	      END_TIME                     DATETIME2,
	      DURATION_SECONDS             INT,
	      TOTAL_DOCUMENTS_PROCESSED    INT               DEFAULT 0,
	      SUCCESSFUL_DOCUMENTS         INT               DEFAULT 0,
	      FAILED_DOCUMENTS             INT               DEFAULT 0,
	      TOTAL_CHUNKS_CREATED         INT               DEFAULT 0,
	      LAST_PROCESSED_DMSN          BIGINT,
	      LAST_PROCESSED_BUSINESS_UNIT NVARCHAR(50),
	      CHECKPOINT_FILE              NVARCHAR(255),
	      ERROR_LOG_FILE               NVARCHAR(255),
	      ERROR_MESSAGE                NVARCHAR(MAX),
	      CREATED_DATE                 DATETIME2         NOT NULL DEFAULT GETDATE(),
	      CREATED_BY                   NVARCHAR(50)      NOT NULL DEFAULT 'SYSTEM',
	      UPDATED_DATE                 DATETIME2,
	      UPDATED_BY                   NVARCHAR(50),
	      CONSTRAINT PK_DMS_SYNC_STATUS PRIMARY KEY (ID),
	      CONSTRAINT CHK_SYNC_STATUS CHECK (SYNC_STATUS IN ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELLED'))
	  );
	  PRINT 'Table DMS_SYNC_STATUS created'
	end
	else
	begin
	  PRINT 'Table DMS_SYNC_STATUS already exists in DMS_SYNC_STATUS'
	end;

	IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_DMS_SYNC_JOB_NAME' AND object_id = OBJECT_ID('DMS_SYNC_STATUS'))
	begin
	  CREATE INDEX IDX_DMS_SYNC_JOB_NAME ON DMS_SYNC_STATUS(JOB_NAME);
	  PRINT 'Index IDX_DMS_SYNC_JOB_NAME created'
	end
	else
	begin
	  PRINT 'Index IDX_DMS_SYNC_JOB_NAME already exists in DMS_SYNC_STATUS'
	end;

	IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_DMS_SYNC_STATUS' AND object_id = OBJECT_ID('DMS_SYNC_STATUS'))
	begin
	  CREATE INDEX IDX_DMS_SYNC_STATUS ON DMS_SYNC_STATUS(SYNC_STATUS);
	  PRINT 'Index IDX_DMS_SYNC_STATUS created'
	end
	else
	begin
	  PRINT 'Index IDX_DMS_SYNC_STATUS already exists in DMS_SYNC_STATUS'
	end;

	IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_DMS_SYNC_START_TIME' AND object_id = OBJECT_ID('DMS_SYNC_STATUS'))
	begin
	  CREATE INDEX IDX_DMS_SYNC_START_TIME ON DMS_SYNC_STATUS(START_TIME);
	  PRINT 'Index IDX_DMS_SYNC_START_TIME created'
	end
	else
	begin
	  PRINT 'Index IDX_DMS_SYNC_START_TIME already exists in DMS_SYNC_STATUS'
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

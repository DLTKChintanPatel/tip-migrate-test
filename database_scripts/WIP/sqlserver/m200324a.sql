/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/24/2020
   versions: 10.0.0.11
      issue: TQ-1630
       desc: Create GT Calibration agent's additional stage tables and modifying existing base tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200324a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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
	set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'STG_GT_CAL_RECORD_PK');
    if @ex < 1
    begin
        EXEC sp_rename 'STG_GT_CAL_RECORD.STG_GT_CAL_RECORD_PK', 'STG_GT_CAL_RECORD_ID', 'COLUMN';
    end;
	
    set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'CAL_RECORD_MTSN');
    if @ex = 1
    begin
        ALTER TABLE STG_GT_CAL_RECORD DROP COLUMN  CAL_RECORD_MTSN;
    end;
   
   	set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'CAL_RECORD_MEMO_TEXT');
    if @ex < 1
    begin
        ALTER TABLE STG_GT_CAL_RECORD ADD CAL_RECORD_MEMO_TEXT NVARCHAR(MAX);
    end;
	
	CREATE TABLE STG_GT_CAL_RESULT (
		STG_GT_CAL_RESULT_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
		STG_GT_CAL_RECORD_ID NUMERIC(10,0) NOT NULL,
		CRIT_SN NUMERIC(10,0) NOT NULL,
		CRIT_REV NUMERIC(10,0) NOT NULL,
		PASS_FAIL NVARCHAR(1) NULL,
		BEFORE_CAL NVARCHAR(8) NULL,
		AFTER_CAL NVARCHAR(8) NULL,
		LOGIN_ID NVARCHAR(8) NULL,
		SKILL_LEVEL NVARCHAR(10) NULL,
		OPERATION_STATUS NVARCHAR(10) NULL,
		CAL_RESULT_MEMO_TEXT NVARCHAR(MAX) NULL,
		REVISION_DATE DATETIME NULL,
		CRIT_TYPE NVARCHAR(1) NULL,
		CRIT_CODE_ORDER NUMERIC(10,0) NULL,
		CRIT_GROUP_ORDER NUMERIC(10,0) NULL,
		REVISION NUMERIC(10,0) NOT NULL,
		IS_TEXT_REVISED NVARCHAR(1) DEFAULT 'F' NOT NULL,
		CRIT_CODE NVARCHAR(20) NULL,
		BUSINESS_UNIT NVARCHAR(3) NOT NULL,
		R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
		TRANS_TYPE NVARCHAR(1) DEFAULT 'A' NOT NULL,
		ERROR_CODE NUMERIC(1,0) NULL,
		ERROR_MSG NVARCHAR(MAX) NULL
		CONSTRAINT STG_GT_CAL_RESULT_PK PRIMARY KEY (STG_GT_CAL_RESULT_PK)
	)
	
	
	CREATE TABLE STG_GT_CAL_STD_USED (
		STG_GT_CAL_STD_USED_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
		STG_GT_CAL_RECORD_ID NUMERIC(10,0) NOT NULL,
		TOOL_NUM NVARCHAR(32) NOT NULL,
		BUSINESS_UNIT NVARCHAR(3) NOT NULL,
		R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
		TRANS_TYPE NVARCHAR(1) DEFAULT 'A' NOT NULL,
		ERROR_CODE NUMERIC(1,0) NULL,
		ERROR_MSG NVARCHAR(MAX) NULL
		CONSTRAINT STG_GT_CAL_STD_USED_PK PRIMARY KEY (STG_GT_CAL_STD_USED_PK)
	)
	
	set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'ATTACHMENT_GRP');
    if @ex = 1
    begin
        ALTER TABLE STG_GT_CAL_RECORD DROP COLUMN  ATTACHMENT_GRP;
    end;
   
   	set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'ATTACHMENT_FILE_NAME');
    if @ex < 1
    begin
        ALTER TABLE STG_GT_CAL_RECORD ADD ATTACHMENT_FILE_NAME NVARCHAR(100) NULL;
    end;
   
   	set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'FILE_ATTACHMENT');
    if @ex < 1
    begin
        ALTER TABLE STG_GT_CAL_RECORD ADD FILE_ATTACHMENT varbinary(MAX) NULL;
    end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go



/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 20/06/2019
   versions: 7.10.9
      issue: 
       desc: Add new staging table: STG_CLAUSE_CODE
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190620b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
  if Not exists (select * from sysobjects where name = 'STG_CLAUSE_CODE')
    CREATE TABLE STG_CLAUSE_CODE (
	  CLAUSE_CODE_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  CLAUSE_CODE NVARCHAR(20) NOT NULL,
	  CLAUSE_DESC NVARCHAR(100),
	  R_STATUS NVARCHAR(1) NOT NULL,
	  TRANS_TYPE NVARCHAR(1) NOT NULL,
	  ATTACHMENT_FILE_NAME NVARCHAR(100),
	  FILE_ATTACHMENT  varbinary(MAX) ,
	  HOST_MRP_TYPE NVARCHAR(12) ,
	  HOST_ORGANIZATION NVARCHAR(10) ,
	  HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL,
	  HOST_LAST_MODIFIED_DATE DATETIME,
	  ERROR_CODE NUMERIC(1,0) ,
	  ERROR_MSG NVARCHAR(MAX)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190620b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_CLAUSE_CODE')
    ALTER TABLE STG_CLAUSE_CODE ADD CONSTRAINT STG_CLAUSE_CODE_PK PRIMARY KEY(CLAUSE_CODE_ID);

  IF COL_LENGTH('G_CLAUSE_CODE','HOST_MRP_TYPE') IS NULL
    ALTER TABLE G_CLAUSE_CODE ADD HOST_MRP_TYPE NVARCHAR(20);
  IF COL_LENGTH('G_CLAUSE_CODE','HOST_ORGANIZATION') IS NULL
    ALTER TABLE G_CLAUSE_CODE ADD HOST_ORGANIZATION NVARCHAR(10);
  IF COL_LENGTH('G_CLAUSE_CODE','HOST_LAST_IMPORT_DATE') IS NULL
    ALTER TABLE G_CLAUSE_CODE ADD HOST_LAST_IMPORT_DATE DATETIME;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

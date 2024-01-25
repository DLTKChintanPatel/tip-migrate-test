/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/07/2019
   versions: WEB
      issue: 
       desc: Create staging table for STG_WORK_CENTER
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190807a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
  if Not exists (select * from sysobjects where name = 'STG_WORK_CENTER')
    CREATE TABLE STG_WORK_CENTER (
	  WORK_CENTER_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
	  WORK_CENTER nvarchar(30)   NOT NULL,
	  WC_DESC nvarchar(40)   NULL,
	  R_STATUS nvarchar(1)   NOT NULL,
	  BUSINESS_UNIT nvarchar(3)   NOT NULL,
	  ERROR_CODE numeric(1,0) NULL,
	  ERROR_MSG nvarchar(MAX)  NULL,
	  HOST_ORGANIZATION nvarchar(10)   NULL,
	  HOST_LAST_MODIFIED_DATE datetime NULL,
	  HOST_LAST_IMPORT_DATE datetime DEFAULT getdate() NULL,
	  HOST_MRP_TYPE nvarchar(20)   DEFAULT 'TIPQA' NOT NULL
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_WORK_CENTER')
    ALTER TABLE STG_WORK_CENTER ADD CONSTRAINT STG_WORK_CENTER_PK PRIMARY KEY (WORK_CENTER_ID);
	
  if Not exists (select * from sysindexes where name = 'STG_WORK_CENTER001')
    CREATE UNIQUE INDEX STG_WORK_CENTER001 ON STG_WORK_CENTER (WORK_CENTER, BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
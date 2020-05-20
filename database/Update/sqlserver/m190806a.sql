/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/06/2019
   versions: WEB
      issue: 
       desc: Create Staging table for STG_DEPARTMENT
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190806a'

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
  if Not exists (select * from sysobjects where name = 'STG_DEPARTMENT')
    CREATE TABLE STG_DEPARTMENT (
	  DEPARTMENT_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  DEPT_CODE nvarchar(20) NOT NULL,
	  DEPT_NUMBER nvarchar(20) NOT NULL,
	  DEPT_NAME nvarchar(20),
	  R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
	  TRANS_TYPE nvarchar(1) NOT NULL,
	  ERROR_CODE numeric(1,0),
	  ERROR_MSG nvarchar(MAX),
	  HOST_LAST_MODIFIED_DATE datetime,
	  HOST_LAST_IMPORT_DATE datetime DEFAULT getdate() NOT NULL,
	  HOST_MRP_TYPE nvarchar(20) DEFAULT 'TIPQA' NOT NULL,
	  HOST_ORGANIZATION nvarchar(10)
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_DEPARTMENT')
    ALTER TABLE STG_DEPARTMENT ADD CONSTRAINT STG_DEPARTMENT_PK PRIMARY KEY (DEPARTMENT_ID);
	
  if Not exists (select * from sysindexes where name = 'STG_DEPARTMENT001')
    CREATE UNIQUE INDEX STG_DEPARTMENT001 ON STG_DEPARTMENT (DEPARTMENT_ID, BUSINESS_UNIT);
  if Not exists (select * from sysindexes where name = 'STG_DEPARTMENT002')
    CREATE INDEX STG_DEPARTMENT002 ON STG_DEPARTMENT (BUSINESS_UNIT);
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
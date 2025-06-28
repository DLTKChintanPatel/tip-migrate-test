/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/19/2019
   versions: 7.10.9
      issue: 
       desc: Add new table for Project Staging
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190619a'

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
  if Not exists (select * from sysobjects where name = 'STG_PROJECT')
    CREATE TABLE STG_PROJECT (
	  PROJECT_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
	  PROJECT nvarchar(50) NOT NULL,
	  PROJECT_DESC nvarchar(60),
	  HOST_PROJECT_ID numeric(10,0),
	  TASK_ID numeric(10,0) NOT NULL,
	  TASK_NUMBER nvarchar(30) NOT NULL,
	  TASK_NAME nvarchar(60) NOT NULL,
	  CONTRACT nvarchar(130),
	  PRIORITY_RATING nvarchar(30),
	  USE_PROJ_MRB_APPR nvarchar(1) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  APPLIES_TO_FRACAS nvarchar(1) NOT NULL,
	  CONTRACT_TYPE nvarchar(125),
	  TRANS_TYPE nvarchar(1) NOT NULL,
	  R_STATUS nvarchar(1) DEFAULT ('A') NOT NULL,
	  ERROR_CODE numeric(1,0),
	  ERROR_MSG nvarchar(MAX),
	  HOST_LAST_IMPORT_DATE datetime default getdate() not null,
	  HOST_MRP_TYPE nvarchar(12),
	  HOST_ORGANIZATION nvarchar(10)  
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190619a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_PROJECT')
    alter table STG_PROJECT add constraint STG_PROJECT_PK primary key (PROJECT_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Munish Oberoi
       date: 06/13/2019
   versions: 7.10.9
      issue: TipQAWeb background process.
       desc: Add tables for Project/Task.
 New Fields:

*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190613g'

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
  if Not exists (select * from sysobjects where name = 'G_PROJECT')
    Create Table G_PROJECT (
	  G_PROJECT_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  PROJECT nvarchar(50) NOT NULL,
	  CONTRACT nvarchar(130),
	  PROJECT_ID numeric(10,0) NOT NULL,
	  PRIORITY_RATING nvarchar(30),
	  USE_PROJ_MRB_APPR nvarchar(1) NOT NULL,
	  APPLIES_TO_FRACAS nvarchar(1) NOT NULL,
	  PROJECT_DESC nvarchar(60),
	  CONTRACT_TYPE nvarchar(125),
	  R_STATUS nvarchar(1) NOT NULL,
	  HOST_MRP_TYPE nvarchar(12),
	  HOST_LAST_IMPORT_DATE datetime,
	  HOST_ORGANIZATION nvarchar(10),
	  WHO_MODIFIED nvarchar(8),
	  DATE_MODIFIED datetime  
	);
	
  if Not exists (select * from sysobjects where name = 'G_PROJECT_TASK')
    Create Table G_PROJECT_TASK (
	  G_PROJECT_TASK_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  PROJECT nvarchar(50) NOT NULL,
	  TASK_ID numeric(10,0) NOT NULL,
	  TASK_NUMBER nvarchar(30) NOT NULL,
	  TASK_NAME nvarchar(60) NOT NULL,
	  R_STATUS nvarchar(1) NOT NULL,
	  WHO_MODIFIED nvarchar(8),
	  DATE_MODIFIED datetime  
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190613g'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_PROJECT')
    alter table G_PROJECT add constraint G_PROJECT_PK primary key (G_PROJECT_PK);
  if Not exists (select * from sysindexes where name = 'G_PROJECT001')
    create unique index G_PROJECT001 on G_PROJECT (BUSINESS_UNIT, PROJECT);
  if Not exists (select * from sysindexes where name = 'G_PROJECT002')
    create index G_PROJECT002 on G_PROJECT (BUSINESS_UNIT, CONTRACT);
	
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_PROJECT_TASK')
    alter table G_PROJECT_TASK add constraint G_PROJECT_TASK_PK primary key (G_PROJECT_TASK_PK);
  if Not exists (select * from sysindexes where name = 'G_PROJECT_TASK001')
    create unique index G_PROJECT_TASK001 on G_PROJECT_TASK (BUSINESS_UNIT, PROJECT, TASK_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

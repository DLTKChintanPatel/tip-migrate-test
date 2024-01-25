/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add G_MANUFACTURING_CHANGE_RECORD table. 
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509j'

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
  if Not exists (select * from sysobjects where name = 'G_MANUFACTURING_CHANGE_RECORD')
    CREATE TABLE G_MANUFACTURING_CHANGE_RECORD(
	  MANUFACTURING_CHANGE_RECORD_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
	  PLAN_NUMBER numeric(10, 0) NOT NULL,
	  PLAN_REVISION numeric(10, 0) NOT NULL,
	  CHANGE_EVENT nvarchar(1) NOT NULL,
	  CHANGED nvarchar(1) NOT NULL,
	  WHO_MODIFIED nvarchar(8),
	  DATE_MODIFIED datetime,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  APPROVAL_STATUS nvarchar(8)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509j'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_MANUFACTURING_CHANGE_RECORD')
    Alter Table G_MANUFACTURING_CHANGE_RECORD Add Constraint MANUFACTURING_CHANGE_RECORD_PK Primary Key (MANUFACTURING_CHANGE_RECORD_PK);

  if Not exists (select * from sysindexes where name = 'G_MANUFACTURING_CHANGE_REC')
    CREATE UNIQUE INDEX G_MANUFACTURING_CHANGE_REC ON G_MANUFACTURING_CHANGE_RECORD (PLAN_NUMBER, PLAN_REVISION, CHANGE_EVENT, BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

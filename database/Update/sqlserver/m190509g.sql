/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add G_PLANNING_APPROVAL_TYPE table. 
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509g'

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
  if Not exists (select * from sysobjects where name = 'G_PLANNING_APPROVAL_TYPE')
    CREATE TABLE G_PLANNING_APPROVAL_TYPE(
	  G_PLANNING_APPROVAL_TYPE_PK numeric(10, 0) IDENTITY(1,1) NOT NULL,
	  PLANNING_APPROVAL_TYPE nvarchar(50) NOT NULL,
	  PLANNING_APPROVAL_DESC nvarchar(240),
	  R_STATUS nvarchar(1) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  WHO_MODIFIED nvarchar(8),
	  DATE_MODIFIED datetime
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509g'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_PLANNING_APPROVAL_TYPE')
    Alter Table G_PLANNING_APPROVAL_TYPE Add Constraint G_PLANNING_APPROVAL_TYPE_PK Primary Key (G_PLANNING_APPROVAL_TYPE_PK);

  if Not exists (select * from sysindexes where name = 'G_PLANNING_APPROVAL_TYPE001')
    CREATE UNIQUE INDEX G_PLANNING_APPROVAL_TYPE001 ON G_PLANNING_APPROVAL_TYPE (PLANNING_APPROVAL_TYPE,BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

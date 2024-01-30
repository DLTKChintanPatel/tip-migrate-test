/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Create MD_PWADMIN table
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509c'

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
  if Not exists (select * from sysobjects where name = 'MD_PWADMIN')
    CREATE TABLE MD_PWADMIN(
	  SECURITY_GROUP nvarchar(10) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  ALW_EDIT_MFG_PLAN nvarchar(1) NOT NULL,
	  ALW_PRIOR_RLS_PLAN nvarchar(1) NOT NULL,
	  ALW_RMV_HOLD nvarchar(1) NOT NULL,
	  ALW_ASSOC_MFG_PLAN nvarchar(1) NOT NULL,
	  ALW_ADD_REQUIREMENT nvarchar(1) NOT NULL,
	  ALLOW_APPROVAL_OVERRIDE nvarchar(1) NOT NULL,
	  MD_PWADMIN_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
	  ALW_EDIT_WORK_ORDER nvarchar(1) NOT NULL
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'MD_PWADMIN')
    Alter Table MD_PWADMIN Add Constraint MD_PWADMIN_PK Primary Key (MD_PWADMIN_PK);
  
  if Not exists (select * from sysindexes where name = 'MD_PWADMIN001')
    CREATE UNIQUE INDEX MD_PWADMIN001 ON MD_PWADMIN (SECURITY_GROUP, BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

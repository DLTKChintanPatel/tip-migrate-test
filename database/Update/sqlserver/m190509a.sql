/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Create GD_PROGRAM_TO_LOGIN table
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509a'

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
  if Not exists (select * from sysobjects where name = 'GD_PROGRAM_TO_LOGIN')
    CREATE TABLE GD_PROGRAM_TO_LOGIN(
	  GD_PROGRAM_TO_LOGIN_PK numeric(10, 0) IDENTITY(1,1) NOT NULL,
	  PROGRAM_CODE nvarchar(20) NOT NULL,
	  LOGINID nvarchar(8) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  ORIG_BUSINESS_UNIT nvarchar(3) NOT NULL,
	  WHO_MODIFIED nvarchar(8),
	  DATE_MODIFIED datetime
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'GD_PROGRAM_TO_LOGIN')
    Alter Table GD_PROGRAM_TO_LOGIN Add Constraint GD_PROGRAM_TO_LOGIN_PK Primary Key (GD_PROGRAM_TO_LOGIN_PK);

  if Not exists (select * from sysindexes where name = 'GD_PROGRAM_TO_LOGIN001')
    CREATE UNIQUE INDEX GD_PROGRAM_TO_LOGIN001 ON GD_PROGRAM_TO_LOGIN (PROGRAM_CODE, LOGINID, BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

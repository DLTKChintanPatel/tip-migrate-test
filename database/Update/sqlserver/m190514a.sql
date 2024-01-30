/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/14/2019
   versions: WEB
      issue: 
       desc: Create MSG_JOB and SERVICE_REG tables
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190514a'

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
  if Not exists (select * from sysobjects where name = 'MSG_JOB')
    CREATE TABLE MSG_JOB (
	  JID NVARCHAR(50) NOT NULL,
	  NID NVARCHAR(50) NOT NULL,
	  TOPIC NVARCHAR(50) NOT NULL,
	  MSG NVARCHAR(1000) NOT NULL,
	  CREATED DATETIME NOT NULL
	);
	
  if Not exists (select * from sysobjects where name = 'SERVICE_REG')
    CREATE TABLE SERVICE_REG (
	  ID NVARCHAR(50) NOT NULL,
	  CREATED DATETIME NOT NULL,
	  UPDATED DATETIME NOT NULL
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190514a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'MSG_JOB')
    Alter Table MSG_JOB Add Constraint MSG_JOB_PK Primary Key (JID);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'SERVICE_REG')
    Alter Table SERVICE_REG Add Constraint SERVICE_REG_PK Primary Key (ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

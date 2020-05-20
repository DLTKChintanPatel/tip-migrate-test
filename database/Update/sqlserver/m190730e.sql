/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/30/2019
   versions: 7.10.9
      issue: 
       desc: Add new table for LOGGED IN USERS
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190730e'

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
		
  if Not exists (select * from sysobjects where name = 'G_LOGGED_IN_USERS')
    CREATE TABLE G_LOGGED_IN_USERS (
	  G_LOGGED_IN_USERS_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
	  LOGINID nvarchar(8) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  MACHINE nvarchar(50),
	  CONNECT_TIME datetime,
	  LAST_ACTIVE datetime
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_LOGGED_IN_USERS')
    ALTER TABLE G_LOGGED_IN_USERS ADD CONSTRAINT G_LOGGED_IN_USERS_PK PRIMARY KEY (G_LOGGED_IN_USERS_PK);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
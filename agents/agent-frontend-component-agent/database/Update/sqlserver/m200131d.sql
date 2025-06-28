/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Rama
       date: 01/30/2020
   versions: V7.10.13
      issue: 34846 - Too many users in Approval group causes issues related to slow processing and missed emails
       desc: Script to increase size of PRIMARY_LOGINS field from G_EMAIL_MSG table from 200 to 255.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200131d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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

	ALTER TABLE G_EMAIL_MSG ALTER COLUMN PRIMARY_LOGINS NVARCHAR(255);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

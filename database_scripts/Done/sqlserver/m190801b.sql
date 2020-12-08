/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/01/2019
   versions: WEB
      issue: 
       desc: R_STATUS column for G_LOGGED_IN_USERS
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190801b'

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
	set @ex = dbo.columnExists('G_LOGGED_IN_USERS', 'R_STATUS');
	if @ex < 1
	begin
		ALTER TABLE G_LOGGED_IN_USERS ADD R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL;	
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
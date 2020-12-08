/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 08/15/2019
   versions: 7.10
      issue: 37160
       desc: Add new column in TCM_PWADMIN table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190815a'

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
	set @ex = dbo.columnExists('TCM_PWADMIN', 'ALLOW_ENTRY_SHELFLIFE_EXPDATE');
	if @ex < 1
	begin
		ALTER TABLE TCM_PWADMIN ADD ALLOW_ENTRY_SHELFLIFE_EXPDATE nvarchar(1) NOT NULL DEFAULT 'F';	
	end;
	
	set @ex = dbo.columnExists('TCM_PWADMIN', 'ALLOW_ENTRY_REM_ROOM_MINS');
	if @ex < 1
	begin
		ALTER TABLE TCM_PWADMIN ADD	ALLOW_ENTRY_REM_ROOM_MINS nvarchar(1) NOT NULL DEFAULT 'F';	
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
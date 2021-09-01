/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
   mods by: Chintan
   date: 09/01/2021
   versions: WEB
   issue: TWJ-5901
   desc: Increase DISPLAY_KEY column size to 81
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210901a'
DECLARE @ex int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
	
	set @ex = dbo.columnExists('Q_CHOICE', 'DISPLAY_KEY');
	if @ex > 0
	begin
		ALTER TABLE Q_CHOICE ALTER COLUMN DISPLAY_KEY NVARCHAR(81);
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

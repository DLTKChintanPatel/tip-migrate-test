/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 08/19/2021
   versions: 10.0.0.16
      issue: TWJ-2322
       desc: Add new column PAGE_NO in G_CHAR_MNGMNT_BUBBLES and G_CHAR_MNGMNT_BUBBLES_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210819b'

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

    set @ex = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES', 'PAGE_NO');
	if @ex < 1
	begin
		ALTER TABLE G_CHAR_MNGMNT_BUBBLES ADD PAGE_NO NUMERIC(4, 0) NOT NULL DEFAULT (1) WITH VALUES;
	end;

    set @ex = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES_HIST', 'PAGE_NO');
	if @ex < 1
	begin
		ALTER TABLE G_CHAR_MNGMNT_BUBBLES_HIST ADD PAGE_NO NUMERIC(4, 0) NOT NULL DEFAULT (1) WITH VALUES;
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
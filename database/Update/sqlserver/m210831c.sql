/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/31/2021
   versions: 10.0.0.16
      issue: TWJ-4668
       desc: New column USING_CA_TRACE in tables RSK_TYPE and RSK_TYPE_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210831c'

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

    set @ex = dbo.columnExists('RSK_TYPE', 'USING_CA_TRACE');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE ADD USING_CA_TRACE NVARCHAR(1) NOT NULL DEFAULT ('F') WITH VALUES;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'USING_CA_TRACE');
	if @ex < 1
	begin
		ALTER TABLE RSK_TYPE_HIST ADD USING_CA_TRACE NVARCHAR(1) NOT NULL DEFAULT ('F') WITH VALUES;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
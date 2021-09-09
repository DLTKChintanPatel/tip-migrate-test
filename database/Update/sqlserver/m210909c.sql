/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/09/2021
   versions: 10.0.0.16
      issue: TWJ-4668
       desc: Removing an unneeded column from the database for RSK.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210909a'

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

	set @ex = dbo.columnExists('RSK_TYPE_RPT_TYPE_REL', 'RSK_RPT_TYPE');
	if @ex > 0
	begin
	  alter table RSK_TYPE_RPT_TYPE_REL alter column RSK_RPT_TYPE nvarchar(20) null;
      alter table RSK_TYPE_RPT_TYPE_REL drop column RSK_RPT_TYPE;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
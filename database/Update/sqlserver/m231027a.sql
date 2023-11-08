/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 10/27/2023
   versions: 10.18
   issue: 2026591
   desc:  Add column  'TARGET', 'SPEC_MIN', 'SPEC_MAX'  in GT_CAL_RESULT table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231027a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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

	set @ex = dbo.columnExists('GT_CAL_RESULT', 'TARGET');
	if @ex < 1
	begin
	  ALTER TABLE GT_CAL_RESULT ADD TARGET  numeric(13,6);
	end;
	
	set @ex = dbo.columnExists('GT_CAL_RESULT', 'SPEC_MIN');
	if @ex < 1
	begin
	  ALTER TABLE GT_CAL_RESULT ADD SPEC_MIN  numeric(13,6);
	end;
	
	set @ex = dbo.columnExists('GT_CAL_RESULT', 'SPEC_MAX');
	if @ex < 1
	begin
	  ALTER TABLE GT_CAL_RESULT ADD SPEC_MAX  numeric(13,6);
	end;
	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

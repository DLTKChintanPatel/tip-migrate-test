/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 09/14/2020
   versions: 10.0.0.15
      issue: TWJ-1049
       desc: Added a WORK_ORDER_NOTE_MTSN field to the STG_WORK_ORDER table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200914a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'WORK_ORDER_NOTE_MTSN');
	if @ex < 1
	begin
		ALTER TABLE STG_WORK_ORDER ADD WORK_ORDER_NOTE_MTSN NUMERIC(10,0) NULL;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
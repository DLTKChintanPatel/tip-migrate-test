/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
    date: 04/10/2020
    versions: 10.0.0.12
    issue: TQ-2300
    desc: Add new field to STG_WORK_ORDER
    New Fields: LOT_CODE	
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200410a'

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
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'LOT_CODE');
	if @ex < 1
	begin
		ALTER TABLE STG_WORK_ORDER ADD LOT_CODE NVARCHAR(80);
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


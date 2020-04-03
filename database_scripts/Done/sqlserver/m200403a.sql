/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
    date: 04/03/2020
    versions: 10.0.0.11
    issue: 40446
    desc: Add new field to STG_ROUTE_CODE
    New Fields: STEP_ORDER_SUB	
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200403a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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
	
	set @ex = dbo.columnExists('STG_ROUTE_CODE', 'STEP_ORDER_SUB');
	if @ex < 1
	begin
		ALTER TABLE STG_ROUTE_CODE ADD STEP_ORDER_SUB NUMERIC(10,0);
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go



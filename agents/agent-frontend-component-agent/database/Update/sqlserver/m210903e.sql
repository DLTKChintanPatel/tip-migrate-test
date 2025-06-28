/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/03/2021
   versions: 10.0.0.16
      issue: TWJ-3695
       desc: Add OPERATION_HOURS field in STG_WORK_ORDER_OPERATION_STEPS 
 New Fields: OPERATION_HOURS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210903e'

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
      set @ex = dbo.columnExists('STG_WORK_ORDER_OPERATION_STEPS', 'OPERATION_HOURS');
	    if @ex < 1
      begin
        ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS ADD OPERATION_HOURS NUMERIC(14,4);
      end;
      
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
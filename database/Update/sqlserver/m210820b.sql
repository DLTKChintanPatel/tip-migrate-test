/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/20/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Fix the Task Assigned To query field for FME.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210820b'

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

    UPDATE Q_FIELD SET DB_FIELD = 'FME_TASK_PLAN.ASSIGN_TO' WHERE ID = 1140;

    UPDATE Q_FIELD SET DB_FIELD = 'FME_TASK_PLAN.ASSIGN_TO' WHERE ID = 1141;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
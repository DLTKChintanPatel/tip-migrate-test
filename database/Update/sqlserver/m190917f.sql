/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/15/2019
   versions: 
      issue: TQ-680
       desc: Add PROJECT_ID, TASK_ID, PLANNING_GROUP column in STG_WORK_ORDER and G_WORK_ORDERS
 New Fields: PROJECT_ID, TASK_ID, PLANNING_GROUP
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190917f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
  IF COL_LENGTH('STG_WORK_ORDER','PROJECT_ID') IS NULL
    ALTER TABLE STG_WORK_ORDER ADD PROJECT_ID NUMERIC(10,0);
  IF COL_LENGTH('STG_WORK_ORDER','TASK_ID') IS NULL
    ALTER TABLE STG_WORK_ORDER ADD TASK_ID NUMERIC(10,0);
  IF COL_LENGTH('STG_WORK_ORDER','PLANNING_GROUP') IS NULL
    ALTER TABLE STG_WORK_ORDER ADD PLANNING_GROUP NVARCHAR(30);

  IF COL_LENGTH('G_WORK_ORDERS','PROJECT_ID') IS NULL
    ALTER TABLE G_WORK_ORDERS ADD PROJECT_ID NUMERIC(10,0);
  IF COL_LENGTH('G_WORK_ORDERS','TASK_ID') IS NULL
    ALTER TABLE G_WORK_ORDERS ADD TASK_ID NUMERIC(10,0);
  IF COL_LENGTH('G_WORK_ORDERS','PLANNING_GROUP') IS NULL
    ALTER TABLE G_WORK_ORDERS ADD PLANNING_GROUP NVARCHAR(30);

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go

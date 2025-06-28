/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to G_TASK_PLAN_TEMPLATE_UPPER
*/

DECLARE @filename varchar(10)
select @filename = 'm211123ca'
DECLARE @res int
DECLARE @ex int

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
  --      Put all SQL statements here
  -- ----------------------------------------------------------------------
  
  SET @ex = dbo.indexExists('G_TASK_PLAN_TEMPLATE_UPPER', 'G_TASK_PLAN_TEMPLATE_UPPER001');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_TASK_PLAN_TEMPLATE_UPPER001 ON G_TASK_PLAN_TEMPLATE_UPPER (BUSINESS_UNIT, R_STATUS, TEMPLATE_NAME);
  END;
  
  SET @ex = dbo.indexExists('G_TASK_PLAN_TEMPLATE_UPPER', 'G_TASK_PLAN_TEMPLATE_UPPER002');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_TASK_PLAN_TEMPLATE_UPPER002 ON G_TASK_PLAN_TEMPLATE_UPPER (TEMPLATE_NAME, BUSINESS_UNIT);
  END;
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
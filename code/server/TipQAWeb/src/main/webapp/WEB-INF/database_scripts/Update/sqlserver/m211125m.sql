/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index on table 
       RSK_CUSTOM_DATA
       RSK_TASK_PLAN
       RSK_TASK_PLAN_HIST
       SFE_CLOCK
       SFE_WORK_ORDER_GROUPS
       SFE_WORK_ORDER_GROUPS_HIST
*/

DECLARE @filename varchar(10)
select @filename = 'm211125m'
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
  
  SET @ex = dbo.indexExists('RSK_CUSTOM_DATA', 'RSK_CUSTOM_DATA001');
  IF @ex < 1
  BEGIN
	CREATE INDEX RSK_CUSTOM_DATA001 ON RSK_CUSTOM_DATA (BUSINESS_UNIT,RSKSN,ELEMENT_ID,SCREEN_NAME);
  END;

  SET @ex = dbo.indexExists('RSK_TASK_PLAN', 'RSK_TASK_PLAN002');
  IF @ex < 1
  BEGIN
	CREATE INDEX RSK_TASK_PLAN002 ON RSK_TASK_PLAN (RSKSN,BUSINESS_UNIT);
  END;

   SET @ex = dbo.indexExists('RSK_TASK_PLAN_HIST', 'RSK_TASK_PLAN_HIST002');
  IF @ex < 1
  BEGIN
	CREATE INDEX RSK_TASK_PLAN_HIST002 ON RSK_TASK_PLAN_HIST (RSKSN,BUSINESS_UNIT);
  END;

   SET @ex = dbo.indexExists('SFE_CLOCK', 'SFE_CLOCK002');
  IF @ex < 1
  BEGIN
	CREATE INDEX SFE_CLOCK002 ON SFE_CLOCK (BUSINESS_UNIT, LOGINID);
  END;

   SET @ex = dbo.indexExists('SFE_WORK_ORDER_GROUPS', 'SFE_WORK_ORDER_GROUPS001');
  IF @ex < 1
  BEGIN
	CREATE INDEX SFE_WORK_ORDER_GROUPS001 ON SFE_WORK_ORDER_GROUPS (SNSN, BUSINESS_UNIT);
  END;

   SET @ex = dbo.indexExists('SFE_WORK_ORDER_GROUPS', 'SFE_WORK_ORDER_GROUPS002');
  IF @ex < 1
  BEGIN
	CREATE INDEX SFE_WORK_ORDER_GROUPS002 ON SFE_WORK_ORDER_GROUPS (GROUP_NUMBER, BUSINESS_UNIT);
  END;

   SET @ex = dbo.indexExists('SFE_WORK_ORDER_GROUPS_HIST', 'SFE_WORK_ORDER_GROUPS_HIST001');
  IF @ex < 1
  BEGIN
	CREATE INDEX SFE_WORK_ORDER_GROUPS_HIST001 ON SFE_WORK_ORDER_GROUPS_HIST (SNSN, BUSINESS_UNIT);
  END;

   SET @ex = dbo.indexExists('SFE_WORK_ORDER_GROUPS_HIST', 'SFE_WORK_ORDER_GROUPS_HIST002');
  IF @ex < 1
  BEGIN
	CREATE INDEX SFE_WORK_ORDER_GROUPS_HIST002 ON SFE_WORK_ORDER_GROUPS_HIST (GROUP_NUMBER, BUSINESS_UNIT);
  END;
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
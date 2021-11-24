/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to GT_NUM_RESULT, GT_PREVENT_MAINTENANCE, GT_PREVENT_MAINTENANCE_HIST
*/

DECLARE @filename varchar(10)
select @filename = 'm211124g'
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
  
  SET @ex = dbo.indexExists('GT_NUM_RESULT', 'GT_NUM_RESULT003');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_NUM_RESULT003 ON GT_NUM_RESULT (BUSINESS_UNIT, GTSN, CRIT_CODE, CRIT_TYPE, CRIT_SN);
  END;

  SET @ex = dbo.indexExists('GT_PREVENT_MAINTENANCE', 'GT_PREVENT_MAINTENANCE002');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_PREVENT_MAINTENANCE002 ON GT_PREVENT_MAINTENANCE (BUSINESS_UNIT, TOOL_NUM);
  END;

  SET @ex = dbo.indexExists('GT_PREVENT_MAINTENANCE_HIST', 'GT_PREVENT_MAINTENANCE_HIST002');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_PREVENT_MAINTENANCE_HIST002 ON GT_PREVENT_MAINTENANCE_HIST (BUSINESS_UNIT, TOOL_NUM, GTSN);
  END;
  
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
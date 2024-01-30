/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to G_SN_TRANSACTIONS
*/

DECLARE @filename varchar(10)
select @filename = 'm211123bs'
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
  
  SET @ex = dbo.indexExists('G_SN_TRANSACTIONS', 'G_SN_TRANSACTIONS001');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_SN_TRANSACTIONS001 ON G_SN_TRANSACTIONS (BUSINESS_UNIT, WAREHOUSE, PART_NUMBER, PLANNING_GROUP, PROJECT_ID, TASK_ID);
  END;
  
  SET @ex = dbo.indexExists('G_SN_TRANSACTIONS', 'G_SN_TRANSACTIONS002');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_SN_TRANSACTIONS002 ON G_SN_TRANSACTIONS (BUSINESS_UNIT, PLANNING_GROUP, TASK_ID, PROJECT_ID, WAREHOUSE);
  END;
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
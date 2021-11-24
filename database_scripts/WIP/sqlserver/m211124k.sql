/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to G_USER_SETTINGS, G_VENDOR, G_WORK_DAYS, G_WORK_ORDER_OPERATION_STEPS
*/

DECLARE @filename varchar(10)
select @filename = 'm211124k'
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
  
  SET @ex = dbo.indexExists('G_USER_SETTINGS', 'G_USER_SETTINGS002');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_USER_SETTINGS002 ON G_USER_SETTINGS (MODULE, SETTING_TYPE, GENERIC_NAME, SPECIFIC_NAME, VERSION);
  END;
  
  SET @ex = dbo.indexExists('G_USER_SETTINGS', 'G_USER_SETTINGS003');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_USER_SETTINGS003 ON G_USER_SETTINGS (LOGINID, MODULE, SPECIFIC_NAME, SETTING_TYPE, GENERIC_NAME);
  END;
  
  SET @ex = dbo.indexExists('G_USER_SETTINGS', 'G_USER_SETTINGS004');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_USER_SETTINGS004 ON G_USER_SETTINGS (MODULE, SPECIFIC_NAME, SETTING_TYPE, GENERIC_NAME);
  END;
  
  SET @ex = dbo.indexExists('G_USER_SETTINGS', 'G_USER_SETTINGS005');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_USER_SETTINGS005 ON G_USER_SETTINGS (LOGINID, MODULE, VERSION, SPECIFIC_NAME, GENERIC_NAME);
  END;
  
  SET @ex = dbo.indexExists('G_VENDOR', 'G_VENDOR005');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_VENDOR005 ON G_VENDOR (BUSINESS_UNIT, V_NUMBER, R_STATUS);
  END;
  
  SET @ex = dbo.indexExists('G_VENDOR', 'G_VENDOR006');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_VENDOR006 ON G_VENDOR (BUSINESS_UNIT,  R_STATUS);
  END;
  
  SET @ex = dbo.indexExists('G_VENDOR', 'G_VENDOR007');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_VENDOR007 ON G_VENDOR (SR_CATEGORY, R_STATUS, BUSINESS_UNIT);
  END;
  
  SET @ex = dbo.indexExists('G_WORK_DAYS', 'G_WORK_DAYS002');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_WORK_DAYS002 ON G_WORK_DAYS (BUSINESS_UNIT, WORK_DAY, CALENDAR_DATE);
  END;
  
  
  SET @ex = dbo.indexExists('G_WORK_ORDER_OPERATION_STEPS', 'G_WORK_ORDER_OPERATION_STEPS4');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_WORK_ORDER_OPERATION_STEPS4 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, WORK_ORDER);
  END;
  
  SET @ex = dbo.indexExists('G_WORK_ORDER_OPERATION_STEPS', 'G_WORK_ORDER_OPERATION_STEPS5');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_WORK_ORDER_OPERATION_STEPS5 ON G_WORK_ORDER_OPERATION_STEPS (WORK_ORDER, BUSINESS_UNIT, CHANGE_EVENT_NUM);
  END;
  
  SET @ex = dbo.indexExists('G_WORK_ORDER_OPERATION_STEPS', 'G_WORK_ORDER_OPERATION_STEPS6');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_WORK_ORDER_OPERATION_STEPS6 ON G_WORK_ORDER_OPERATION_STEPS (STEP_SN, BUSINESS_UNIT);
  END;
  
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
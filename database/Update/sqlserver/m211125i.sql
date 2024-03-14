/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to G_WORK_ORDERS, G_WORK_ORDERS_PICK_LIST, GT_CAL_CRITERIA, GT_CAL_CRITERIAHST, 
		GT_CAL_RECORD, GT_CAL_RESULT, GT_CAL_RESULT_HIST, GT_CAL_STD_USED, GT_COMM_CRIT_HIST, GT_COMM_TO_CRIT
*/

DECLARE @filename varchar(10)
select @filename = 'm211125i'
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
  
  SET @ex = dbo.indexExists('G_WORK_ORDERS', 'G_WORK_ORDERS006');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_WORK_ORDERS006 ON G_WORK_ORDERS (WORK_ORDER, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT);
  END;
  
  SET @ex = dbo.indexExists('G_WORK_ORDERS', 'G_WORK_ORDERS007');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_WORK_ORDERS007 ON G_WORK_ORDERS (CHANGE_EVENT_PARENT_WORK_ORDER, BUSINESS_UNIT);
  END;
  
  SET @ex = dbo.indexExists('G_WORK_ORDERS_PICK_LIST', 'G_WORK_ORDERS_PICK_LIST003');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_WORK_ORDERS_PICK_LIST003 ON G_WORK_ORDERS_PICK_LIST (BUSINESS_UNIT, WORK_ORDER);
  END;
  
  SET @ex = dbo.indexExists('G_WORK_ORDERS_PICK_LIST', 'G_WORK_ORDERS_PICK_LIST004');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_WORK_ORDERS_PICK_LIST004 ON G_WORK_ORDERS_PICK_LIST (BUSINESS_UNIT, COMPONENT);
  END;
  
  SET @ex = dbo.indexExists('GT_CAL_CRITERIA', 'GT_CAL_CRITERIA004');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_CAL_CRITERIA004 ON GT_CAL_CRITERIA (BUSINESS_UNIT, TOOL_NUM);
  END;
  
  SET @ex = dbo.indexExists('GT_CAL_CRITERIA', 'GT_CAL_CRITERIA005');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_CAL_CRITERIA005 ON GT_CAL_CRITERIA (BUSINESS_UNIT, CRIT_CODE, TOOL_NUM);
  END;
  
  SET @ex = dbo.indexExists('GT_CAL_CRITERIAHST', 'GT_CALCRITERIAHST2');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_CALCRITERIAHST2 ON GT_CAL_CRITERIAHST (BUSINESS_UNIT, TOOL_NUM);
  END;
  
  SET @ex = dbo.indexExists('GT_CAL_CRITERIAHST', 'GT_CALCRITERIAHST3');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_CALCRITERIAHST3 ON GT_CAL_CRITERIAHST (BUSINESS_UNIT, CRIT_CODE, TOOL_NUM);
  END;
  
  SET @ex = dbo.indexExists('GT_CAL_RECORD', 'GT_CAL_RECORD003');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_CAL_RECORD003 ON GT_CAL_RECORD (BUSINESS_UNIT, NCSN);
  END;
  
  SET @ex = dbo.indexExists('GT_CAL_RECORD', 'GT_CAL_RECORD004');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_CAL_RECORD004 ON GT_CAL_RECORD (BUSINESS_UNIT, TOOL_NUM, CAL_TYPE);
  END;
  
  SET @ex = dbo.indexExists('GT_CAL_RESULT', 'GT_CAL_RESULT002');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_CAL_RESULT002 ON GT_CAL_RESULT (GTSN, CRIT_CODE, BUSINESS_UNIT);
  END;
  
  SET @ex = dbo.indexExists('GT_CAL_RESULT', 'GT_CAL_RESULT003');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_CAL_RESULT003 ON GT_CAL_RESULT (GTSN, CRIT_SN, CRIT_CODE, CRIT_TYPE, BUSINESS_UNIT);
  END;
  
  SET @ex = dbo.indexExists('GT_CAL_RESULT_HIST', 'GT_CAL_RESULT_HIST002');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_CAL_RESULT_HIST002 ON GT_CAL_RESULT_HIST (BUSINESS_UNIT, GTSN);
  END;
  
  SET @ex = dbo.indexExists('GT_CAL_STD_USED', 'GT_CAL_STD_USED002');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_CAL_STD_USED002 ON GT_CAL_STD_USED (GTSN, BUSINESS_UNIT);
  END;
  
  SET @ex = dbo.indexExists('GT_COMM_CRIT_HIST', 'GT_COMM_CRIT_HIST2');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_COMM_CRIT_HIST2 ON GT_COMM_CRIT_HIST (CRIT_CODE, BUSINESS_UNIT);
  END;
  
  SET @ex = dbo.indexExists('GT_COMM_TO_CRIT', 'GT_COMM_TO_CRIT002');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_COMM_TO_CRIT002 ON GT_COMM_TO_CRIT (COMM_REF_NUM, BUSINESS_UNIT);
  END;
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
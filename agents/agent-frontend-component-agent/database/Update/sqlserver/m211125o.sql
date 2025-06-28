/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to GT_TOOL_USE, GT_TRANS_USE, GT_TYPE_HIST, IM_CUSTOM_DATA, IM_MATERIAL_ALLOCATION, 
              IP_COMM_CRIT, IP_COMM_CRIT_HIST, IP_COMM_TO_CRIT, IP_CRIT_REQ_TOOLS
*/

DECLARE @filename varchar(10)
select @filename = 'm211125o'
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
  
  SET @ex = dbo.indexExists('GT_TOOL_USE', 'GT_TOOL_USE004');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_TOOL_USE004 ON GT_TOOL_USE (BUSINESS_UNIT, TOOL_NUM, TOOL_NUM_STATUS, GTYPE);
  END;
  
  SET @ex = dbo.indexExists('GT_TRANS_USE', 'GT_TRANS_USE004');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_TRANS_USE004 ON GT_TRANS_USE (BUSINESS_UNIT, TOOL_NUM, TOOL_NUM_STATUS);
  END;
  
  SET @ex = dbo.indexExists('GT_TYPE_HIST', 'GT_TYPE_HIST002');
  IF @ex < 1
  BEGIN
	CREATE INDEX GT_TYPE_HIST002 ON GT_TYPE_HIST (BUSINESS_UNIT, GTYPE);
  END;
  
  SET @ex = dbo.indexExists('IM_CUSTOM_DATA', 'IM_CUSTOM_DATA001');
  IF @ex < 1
  BEGIN
	CREATE INDEX IM_CUSTOM_DATA001 ON IM_CUSTOM_DATA (BUSINESS_UNIT, G_ITEM_MASTER_PK,  ELEMENT_ID, SCREEN_NAME, REVISION);
  END;
  
  
  SET @ex = dbo.indexExists('IM_MATERIAL_ALLOCATION', 'IM_MATERIAL_ALLOCATION001');
  IF @ex < 1
  BEGIN
	CREATE INDEX IM_MATERIAL_ALLOCATION001 ON IM_MATERIAL_ALLOCATION (BUSINESS_UNIT, WORK_ORDER);
  END;
  
  
  SET @ex = dbo.indexExists('IM_MATERIAL_ALLOCATION', 'IM_MATERIAL_ALLOCATION002');
  IF @ex < 1
  BEGIN
	CREATE INDEX IM_MATERIAL_ALLOCATION002 ON IM_MATERIAL_ALLOCATION (BUSINESS_UNIT, INVENTORY_ITEM_NUMBER);
  END;
  
  
  SET @ex = dbo.indexExists('IM_MATERIAL_ALLOCATION', 'IM_MATERIAL_ALLOCATION003');
  IF @ex < 1
  BEGIN
	CREATE INDEX IM_MATERIAL_ALLOCATION003 ON IM_MATERIAL_ALLOCATION (BUSINESS_UNIT, ELEMENT_ID);
  END;
  
  SET @ex = dbo.indexExists('IP_COMM_CRIT', 'IP_COMM_CRIT002');
  IF @ex < 1
  BEGIN
	CREATE INDEX IP_COMM_CRIT002 ON IP_COMM_CRIT (BUSINESS_UNIT, CRIT_CODE, CRIT_STATUS);
  END;
  
  SET @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST002');
  IF @ex < 1
  BEGIN
	CREATE INDEX IP_COMM_CRIT_HIST002 ON IP_COMM_CRIT_HIST (BUSINESS_UNIT, CRIT_CODE, CRIT_STATUS);
  END;
  
  SET @ex = dbo.indexExists('IP_COMM_CRIT_HIST', 'IP_COMM_CRIT_HIST003');
  IF @ex < 1
  BEGIN
	CREATE INDEX IP_COMM_CRIT_HIST003 ON IP_COMM_CRIT_HIST (BUSINESS_UNIT, CRIT_CODE, CRIT_REV);
  END;
  
  SET @ex = dbo.indexExists('IP_COMM_TO_CRIT', 'IP_COMM_TO_CRIT002');
  IF @ex < 1
  BEGIN
	CREATE INDEX IP_COMM_TO_CRIT002 ON IP_COMM_TO_CRIT (COMM_REF_NUM, CRIT_CODE, BUSINESS_UNIT);
  END;
  
  SET @ex = dbo.indexExists('IP_CRIT_REQ_TOOLS', 'IP_CRIT_REQ_TOOLS001');
  IF @ex < 1
  BEGIN
	CREATE INDEX IP_CRIT_REQ_TOOLS001 ON IP_CRIT_REQ_TOOLS (CRIT_CODE, CRIT_REV, CRIT_SN, BUSINESS_UNIT);
  END;
  
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
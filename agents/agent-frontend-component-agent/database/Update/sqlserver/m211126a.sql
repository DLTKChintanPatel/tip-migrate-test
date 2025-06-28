/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/26/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to IP_CRITERIA, IP_CRITERIA_HIST, IP_CUSTOM_DATA, RSK_RECORD
*/

DECLARE @filename varchar(10)
select @filename = 'm211126a'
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
  
  SET @ex = dbo.indexExists('IP_CRITERIA', 'IPCRITERIA005');
  IF @ex < 1
  BEGIN
	CREATE INDEX IPCRITERIA005 ON IP_CRITERIA (BUSINESS_UNIT, CRIT_SN, PART_NUMBER, PART_REVISION);
  END;
  
  
  SET @ex = dbo.indexExists('IP_CRITERIA', 'IPCRITERIA006');
  IF @ex < 1
  BEGIN
	CREATE INDEX IPCRITERIA006 ON IP_CRITERIA (BUSINESS_UNIT, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, PART_NUMBER, PART_REVISION, CRIT_CODE);
  END;
  
  
  
  SET @ex = dbo.indexExists('IP_CRITERIA_HIST', 'IP_CRITERIA_HIST04');
  IF @ex < 1
  BEGIN
	CREATE INDEX IP_CRITERIA_HIST04 ON IP_CRITERIA_HIST (CRIT_SN, BUSINESS_UNIT, CRIT_STATUS);
  END;
  
  
  SET @ex = dbo.indexExists('IP_CRITERIA_HIST', 'IP_CRITERIA_HIST05');
  IF @ex < 1
  BEGIN
	CREATE INDEX IP_CRITERIA_HIST05 ON IP_CRITERIA_HIST (BUSINESS_UNIT, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, PART_NUMBER, PART_REVISION, CRIT_CODE);
  END;
  
  SET @ex = dbo.indexExists('IP_CUSTOM_DATA', 'IP_CUSTOM_DATA001');
  IF @ex < 1
  BEGIN
	CREATE INDEX IP_CUSTOM_DATA001 ON IP_CUSTOM_DATA (BUSINESS_UNIT, IPSN,  ELEMENT_ID, REVISION);
  END;
  
  
  SET @ex = dbo.indexExists('RSK_RECORD', 'RSK_RECORD002');
  IF @ex < 1
  BEGIN
	CREATE INDEX RSK_RECORD002 ON RSK_RECORD (BUSINESS_UNIT, RSK_STATUS);
  END;
  
  
  SET @ex = dbo.indexExists('RSK_RECORD', 'RSK_RECORD003');
  IF @ex < 1
  BEGIN
	CREATE INDEX RSK_RECORD003 ON RSK_RECORD (RSK_TYPE , BUSINESS_UNIT, RSK_STATUS);
  END;
  
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
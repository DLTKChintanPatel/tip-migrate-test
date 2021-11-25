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

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211125o';
  res := update_begin_step(filename, '10.0.0.16');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
    dbms_output.put_line(concat('execute ', filename));
    -- ----------------------------------------------------------------------
    --      Put all SQL statements here
    -- ----------------------------------------------------------------------
  
	BEGIN
		execute immediate 'CREATE INDEX GT_TOOL_USE004 ON GT_TOOL_USE (BUSINESS_UNIT, TOOL_NUM, TOOL_NUM_STATUS, GTYPE)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
  
	BEGIN
		execute immediate 'CREATE INDEX GT_TRANS_USE004 ON GT_TRANS_USE (BUSINESS_UNIT, TOOL_NUM, TOOL_NUM_STATUS)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
  
	BEGIN
		execute immediate 'CREATE INDEX GT_TYPE_HIST002 ON GT_TYPE_HIST (BUSINESS_UNIT, GTYPE)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
    
	BEGIN
		execute immediate 'CREATE INDEX IM_CUSTOM_DATA001 ON IM_CUSTOM_DATA (BUSINESS_UNIT, G_ITEM_MASTER_PK,  ELEMENT_ID, SCREEN_NAME, REVISION)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
    
	BEGIN
		execute immediate 'CREATE INDEX IM_MATERIAL_ALLOCATION001 ON IM_MATERIAL_ALLOCATION (BUSINESS_UNIT, WORK_ORDER)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
    
	BEGIN
		execute immediate 'CREATE INDEX IM_MATERIAL_ALLOCATION002 ON IM_MATERIAL_ALLOCATION (BUSINESS_UNIT, INVENTORY_ITEM_NUMBER)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
    
	BEGIN
		execute immediate 'CREATE INDEX IM_MATERIAL_ALLOCATION003 ON IM_MATERIAL_ALLOCATION (BUSINESS_UNIT, ELEMENT_ID)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
    
	BEGIN
		execute immediate 'CREATE INDEX IP_COMM_CRIT002 ON IP_COMM_CRIT (BUSINESS_UNIT, CRIT_CODE, CRIT_STATUS)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
    
	BEGIN
		execute immediate 'CREATE INDEX IP_COMM_CRIT_HIST002 ON IP_COMM_CRIT_HIST (BUSINESS_UNIT, CRIT_CODE, CRIT_STATUS)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
    
	BEGIN
		execute immediate 'CREATE INDEX IP_COMM_CRIT_HIST003 ON IP_COMM_CRIT_HIST (BUSINESS_UNIT, CRIT_CODE, CRIT_REV)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
    
	BEGIN
		execute immediate 'CREATE INDEX IP_COMM_TO_CRIT002 ON IP_COMM_TO_CRIT (COMM_REF_NUM, CRIT_CODE, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
    
	BEGIN
		execute immediate 'CREATE INDEX IP_CRIT_REQ_TOOLS001 ON IP_CRIT_REQ_TOOLS (CRIT_CODE, CRIT_REV, CRIT_SN, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	
-- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
      COMMIT;
    
    END;
  End If;  
END;
/
Exit;
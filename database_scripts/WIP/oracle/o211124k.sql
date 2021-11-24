/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to G_USER_SETTINGS, G_VENDOR, G_WORK_DAYS, G_WORK_ORDER_OPERATION_STEPS
*/

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211124k';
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
		execute immediate 'CREATE INDEX G_USER_SETTINGS002 ON G_USER_SETTINGS (MODULE, SETTING_TYPE, GENERIC_NAME, SPECIFIC_NAME, VERSION)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
		execute immediate 'CREATE INDEX G_USER_SETTINGS003 ON G_USER_SETTINGS (LOGINID, MODULE, SPECIFIC_NAME, SETTING_TYPE, GENERIC_NAME)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
		execute immediate 'CREATE INDEX G_USER_SETTINGS004 ON G_USER_SETTINGS (MODULE, SPECIFIC_NAME, SETTING_TYPE, GENERIC_NAME)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
		execute immediate 'CREATE INDEX G_USER_SETTINGS005 ON G_USER_SETTINGS (LOGINID, MODULE, VERSION, SPECIFIC_NAME, GENERIC_NAME)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
		execute immediate 'CREATE INDEX G_VENDOR005 ON G_VENDOR (BUSINESS_UNIT, V_NUMBER, R_STATUS)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
		execute immediate 'CREATE INDEX G_VENDOR006 ON G_VENDOR (BUSINESS_UNIT,  R_STATUS)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
		execute immediate 'CREATE INDEX G_VENDOR007 ON G_VENDOR (SR_CATEGORY, R_STATUS, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
		execute immediate 'CREATE INDEX G_WORK_DAYS002 ON G_WORK_DAYS (BUSINESS_UNIT, WORK_DAY, CALENDAR_DATE)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
		execute immediate 'CREATE INDEX G_WORK_ORDER_OPERATION_STEPS4 ON G_WORK_ORDER_OPERATION_STEPS (BUSINESS_UNIT, WORK_ORDER)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
		execute immediate 'CREATE INDEX G_WORK_ORDER_OPERATION_STEPS5 ON G_WORK_ORDER_OPERATION_STEPS (WORK_ORDER, BUSINESS_UNIT, CHANGE_EVENT_NUM)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
		execute immediate 'CREATE INDEX G_WORK_ORDER_OPERATION_STEPS6 ON G_WORK_ORDER_OPERATION_STEPS (STEP_SN, BUSINESS_UNIT)';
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
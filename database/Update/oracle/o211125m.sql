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

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211125m';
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
		execute immediate 'CREATE INDEX RSK_CUSTOM_DATA001 ON RSK_CUSTOM_DATA (BUSINESS_UNIT,RSKSN,ELEMENT_ID,SCREEN_NAME)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

    BEGIN
		execute immediate 'CREATE INDEX RSK_TASK_PLAN002 ON RSK_TASK_PLAN (RSKSN,BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

    BEGIN
		execute immediate 'CREATE INDEX RSK_TASK_PLAN_HIST002 ON RSK_TASK_PLAN_HIST (RSKSN,BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
    BEGIN
		execute immediate 'CREATE INDEX SFE_CLOCK002 ON SFE_CLOCK (BUSINESS_UNIT, LOGINID)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

    BEGIN
		execute immediate 'CREATE INDEX SFE_WORK_ORDER_GROUPS001 ON SFE_WORK_ORDER_GROUPS (SNSN, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

    BEGIN
		execute immediate 'CREATE INDEX SFE_WORK_ORDER_GROUPS002 ON SFE_WORK_ORDER_GROUPS (GROUP_NUMBER, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;


    BEGIN
		execute immediate 'CREATE INDEX SFE_WORK_ORDER_GROUPS_HIST001 ON SFE_WORK_ORDER_GROUPS_HIST (SNSN, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

    BEGIN
		execute immediate 'CREATE INDEX SFE_WORK_ORDER_GROUPS_HIST002 ON SFE_WORK_ORDER_GROUPS_HIST (GROUP_NUMBER, BUSINESS_UNIT)';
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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create index APQ_CUSTOM_DATA001 on APQ_CUSTOM_DATA.
             Create index APQ_RECORD002, APQ_RECORD003, APQ_RECORD004, APQ_RECORD005, APQ_RECORD006 on APQ_RECORD.
             Create index APQ_TASK_PLAN002, APQ_TASK_PLAN003, APQ_TASK_PLAN004 on APQ_TASK_PLAN.
             Create index APQ_TASK_PLAN_HIST002 on APQ_TASK_PLAN_HIST.
             Create index APQ_TYPE002 on APQ_TYPE.
             Create index APQ_PROCESS_REPORT001 on APQ_PROCESS_REPORT.
             Create index APQ_TYPE_RPT_TYPE_REL002 on APQ_TYPE_RPT_TYPE_REL.
             Create index CA_APPR002 on CA_APPR.
             Create index CA_CUSTOM_DATA001, CA_CUSTOM_DATA002 on CA_CUSTOM_DATA.
             Create index CA_HUMAN_FACTOR_CATEGORY003 on CA_HUMAN_FACTOR_CATEGORY.
             Create index CA_PROCESS_REPORT2 on CA_PROCESS_REPORT.
             Create index CA_TASK_PLAN003 on CA_TASK_PLAN.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211125h';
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
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

    
    BEGIN
      Execute Immediate 'CREATE INDEX "APQ_CUSTOM_DATA001" ON "APQ_CUSTOM_DATA" ("BUSINESS_UNIT", "APQSN", "SCREEN_NAME", "ELEMENT_ID", "REVISION")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "APQ_RECORD002" ON "APQ_RECORD" ("APQ_STATUS", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "APQ_RECORD003" ON "APQ_RECORD" ("APQ_WHO_RESP", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "APQ_RECORD004" ON "APQ_RECORD" ("BUSINESS_UNIT", "APQNUMBER")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "APQ_RECORD005" ON "APQ_RECORD" ("APQ_TYPE", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "APQ_RECORD006" ON "APQ_RECORD" ("BUSINESS_UNIT", "NEXT_ESC_DATE", "APQ_STATUS")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "APQ_TASK_PLAN002" ON "APQ_TASK_PLAN" ("BUSINESS_UNIT", "APQSN")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "APQ_TASK_PLAN003" ON "APQ_TASK_PLAN" ("ASSIGN_TO", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "APQ_TASK_PLAN004" ON "APQ_TASK_PLAN" ("BUSINESS_UNIT", "NEXT_ESC_DATE")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "APQ_TASK_PLAN_HIST002" ON "APQ_TASK_PLAN_HIST" ("BUSINESS_UNIT", "APQSN")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "APQ_TYPE002" ON "APQ_TYPE" ("BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE UNIQUE INDEX "APQ_PROCESS_REPORT001" ON "APQ_PROCESS_REPORT" ("APQ_RPT_TYPE", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "APQ_TYPE_RPT_TYPE_REL002" ON "APQ_TYPE_RPT_TYPE_REL" ("BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "CA_APPR002" ON "CA_APPR" ("CASN", "BUSINESS_UNIT", "REVISION")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "CA_CUSTOM_DATA001" ON "CA_CUSTOM_DATA" ("BUSINESS_UNIT", "CASN", "SCREEN_NAME", "CA_LETTER", "ELEMENT_ID")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "CA_CUSTOM_DATA002" ON "CA_CUSTOM_DATA" ("BUSINESS_UNIT", "CASN", "SCREEN_NAME", "ELEMENT_ID", "REVISION")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "CA_HUMAN_FACTOR_CATEGORY003" ON "CA_HUMAN_FACTOR_CATEGORY" ("BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "CA_PROCESS_REPORT2" ON "CA_PROCESS_REPORT" ("BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
    BEGIN
      Execute Immediate 'CREATE INDEX "CA_TASK_PLAN003" ON "CA_TASK_PLAN" ("ASSIGN_TO", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
    end;
  End If;	 
END;
/

Exit;

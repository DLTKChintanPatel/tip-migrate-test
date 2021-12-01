/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Chintan
       date: 11/29/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create index NC_TASK_PLAN003, NC_TASK_PLAN004 on NC_TASK_PLAN.
             Create index NC_TASK_CODE002, NC_TASK_CODE003 on NC_TASK_CODE.
             Create index NCSERIALDISP002, NCSERIALDISP003, NCSERIALDISP004 on NC_SERIAL_DISP.
             Create index NC_SERIAL_CREATE02, NC_SERIAL_CREATE03 on NC_SERIAL_CREATE.
             Create index NCSERIALCLS002, NCSERIALCLS003 on NC_SERIAL_CLS.
			 Create index NC_PWADMINEXT001 on NC_PWADMIN_EXT.
			 Create index NC_PROCESS_REPORT2 on NC_PROCESS_REPORT.
			 Create index NC_PROGRAM_TO_LOGIN002 on NC_PROGRAM_TO_LOGIN.
			 Create index NC_PRO_LOG002 on NC_PRO_LOG.
             Create index NC_MULTIPLE_RECEIVERS002 on NC_MULTIPLE_RECEIVERS.
			 Create index NC_MULTIPLE_WORK_ORDERS002 on NC_MULTIPLE_WORK_ORDERS.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211129a';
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
      Execute Immediate 'CREATE INDEX "NC_TASK_PLAN003" ON "NC_TASK_PLAN" ("ASSIGN_TO", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	
    BEGIN
      Execute Immediate 'CREATE INDEX "NC_TASK_PLAN004" ON "NC_TASK_PLAN" ("NCSN", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NC_TASK_CODE002" ON "NC_TASK_CODE" ("TASK_CODE", "R_STATUS" ,"BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NC_TASK_CODE003" ON "NC_TASK_CODE" ("R_STATUS" ,"BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
  
  	BEGIN
      Execute Immediate 'CREATE INDEX "NCSERIALDISP002" ON "NC_SERIAL_DISP" ("NCSN", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

  	BEGIN
      Execute Immediate 'CREATE INDEX "NCSERIALDISP003" ON "NC_SERIAL_DISP" ("NCSN", "NC_LETTER", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	 BEGIN
      Execute Immediate 'CREATE INDEX "NCSERIALDISP004" ON "NC_SERIAL_DISP" ("NCSN", "NC_LETTER", "LINE_NUMBER", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NC_SERIAL_CREATE02" ON "NC_SERIAL_CREATE" ("NCSN", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

  	BEGIN
      Execute Immediate 'CREATE INDEX "NC_SERIAL_CREATE03" ON "NC_SERIAL_CREATE" ("NCSN", "NC_LETTER", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
 
	BEGIN
      Execute Immediate 'CREATE INDEX "NCSERIALCLS002" ON "NC_SERIAL_CLS" ("NCSN", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NCSERIALCLS003" ON "NC_SERIAL_CLS" ("NCSN", "NC_LETTER", "LINE_NUMBER", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NC_PWADMINEXT001" ON "NC_PWADMIN_EXT" ("SECURITY_GROUP", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

	BEGIN
      Execute Immediate 'CREATE INDEX "NC_PROCESS_REPORT2" ON "NC_PROCESS_REPORT" ("BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NC_PROGRAM_TO_LOGIN002" ON "NC_PROGRAM_TO_LOGIN" ("PROGRAM_CODE", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NC_PRO_LOG002" ON "NC_PRO_LOG" ("NC_PROJECT", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NC_MULTIPLE_WORK_ORDERS002" ON "NC_MULTIPLE_WORK_ORDERS" ("NCSN", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "NC_MULTIPLE_RECEIVERS002" ON "NC_MULTIPLE_RECEIVERS" ("NCSN", "BUSINESS_UNIT")';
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

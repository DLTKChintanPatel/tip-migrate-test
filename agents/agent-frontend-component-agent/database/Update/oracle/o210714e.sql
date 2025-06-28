/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Riley
   date: 07/14/2021
   versions: 10.0.0.16
   issue: TWJ-5506
   desc: Risk Assessment Requirement is not listed in Task Plan
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210714e';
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
		Execute Immediate
		'ALTER TABLE APQ_TASK_PLAN ADD RISK_ASSESSMENT_REQ varchar2(1 char) DEFAULT ''F'' NOT NULL';
		
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE APQ_TASK_PLAN_HIST ADD RISK_ASSESSMENT_REQ varchar2(1 char) DEFAULT ''F'' NOT NULL';
		
	  EXCEPTION
		WHEN column_exists THEN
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
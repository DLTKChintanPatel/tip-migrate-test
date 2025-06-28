/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 04/01/2022
   versions: 10.0.0.17
      issue: TWJ-7446
       desc: New column ALLOW_PERFORM_TASK_APPROVAL in table APQ_PWADMIN
			 New column TASK_APPROVAL_REQUIRED in table G_TASK_CODE
			 New columns APPROVAL_REQUIRED, APPROVED_BY, DATE_APPROVED in table APQ_TASK_PLAN
			 New columns APPROVAL_REQUIRED, APPROVED_BY, DATE_APPROVED in table APQ_TASK_PLAN_HIST
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220401a';
  res := update_begin_step(filename, '10.0.0.17');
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
		Execute Immediate 'ALTER TABLE APQ_PWADMIN ADD ALLOW_PERFORM_TASK_APPROVAL VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_TASK_CODE ADD TASK_APPROVAL_REQUIRED VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE APQ_TASK_PLAN ADD APPROVAL_REQUIRED VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE APQ_TASK_PLAN ADD APPROVED_BY VARCHAR2(8 CHAR)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE APQ_TASK_PLAN ADD DATE_APPROVED DATE';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE APQ_TASK_PLAN_HIST ADD APPROVAL_REQUIRED VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE APQ_TASK_PLAN_HIST ADD APPROVED_BY VARCHAR2(8 CHAR)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE APQ_TASK_PLAN_HIST ADD DATE_APPROVED DATE';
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

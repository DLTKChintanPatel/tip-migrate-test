/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 06/02/2022
   versions: 10.0.0.17
   issue: TWJ-8052
   desc: Add APPROVED_BY, APPROVAL_REQUIRED and DATE_APPROVED into APQ_TASK_PLAN_HIST table 
				and Make not-null TASK_APPROVAL_REQUIRED of G_TASK_CODE.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  
BEGIN
  filename := 'o220602a';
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
    Execute Immediate 'ALTER TABLE APQ_TASK_PLAN_HIST ADD APPROVED_BY VARCHAR2(8 CHAR)';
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
    Execute Immediate 'ALTER TABLE APQ_TASK_PLAN_HIST ADD DATE_APPROVED DATE';
    EXCEPTION
    WHEN column_exists THEN
        NULL;
    END;
	
	BEGIN
	  EXECUTE IMMEDIATE 'UPDATE G_TASK_CODE SET TASK_APPROVAL_REQUIRED = ''F'' where TASK_APPROVAL_REQUIRED is null';
	END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE G_TASK_CODE MODIFY TASK_APPROVAL_REQUIRED VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
      EXCEPTION
		WHEN already_not_null THEN NULL;
        WHEN column_not_exists THEN NULL;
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
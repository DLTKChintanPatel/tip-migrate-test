/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/15/2020
   versions: 10.0.0.15
      issue: TWJ-1748
       desc: Add columns APPLIES_TO_APQ, HEADER and RISK_ASSESSMENT_REQ into G_TASK_CODE table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200915c';
  res := update_begin_step(filename, '10.0.0.15');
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
			Execute Immediate 'ALTER TABLE G_TASK_CODE ADD APPLIES_TO_APQ VARCHAR2(1 CHAR) DEFAULT (''F'')';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

		  BEGIN
			Execute Immediate 'ALTER TABLE G_TASK_CODE ADD HEADER VARCHAR2(1 CHAR) DEFAULT (''F'')';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

		  BEGIN
			Execute Immediate 'ALTER TABLE G_TASK_CODE ADD RISK_ASSESSMENT_REQ VARCHAR2(1 CHAR) DEFAULT (''F'')';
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

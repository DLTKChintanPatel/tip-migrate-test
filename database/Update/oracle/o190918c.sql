/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/18/2019
   versions: 
      issue: 
       desc: Add PROJECT_ID to G_PROJECT_TASK 
 New Fields: PROJECT_ID
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190918c';
  res := update_begin_step(filename, '10.0.0.06');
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
		'ALTER TABLE G_PROJECT_TASK ADD PROJECT_ID NUMBER(10,0)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  Execute Immediate
	  'UPDATE G_PROJECT_TASK SET PROJECT_ID = 0';
	  
	  Execute Immediate
	  'ALTER TABLE G_PROJECT_TASK MODIFY PROJECT_ID NUMBER(10,0) NOT NULL';
	  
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
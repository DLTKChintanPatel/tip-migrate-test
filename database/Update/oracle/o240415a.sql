/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 04/15/2024
   versions: 10.18.1
      issue: BUG 2112913
       desc: Handle error code ORA-01451
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  already_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_null, -1451);
BEGIN
  filename := 'o240415a';
  res := update_begin_step(filename, '10.18.1');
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
		Execute Immediate 'ALTER TABLE G_SKILLS_TO_EMP_TEST MODIFY COURSE_ID VARCHAR2(20) NULL';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
		WHEN already_null THEN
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

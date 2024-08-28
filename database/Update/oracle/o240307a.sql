/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 03/07/2024
   versions: 10.18
      issue: 2072749
       desc: Make COURSE_ID column of G_SKILLS_TO_EMP_TEST table Nullable
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  already_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_null, -1451);
BEGIN
  filename := 'o240307a';
  res := update_begin_step(filename, '10.18');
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

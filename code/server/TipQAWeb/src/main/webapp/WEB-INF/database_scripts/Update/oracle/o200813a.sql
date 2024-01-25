/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 08/13/2020
   versions: 10.0.0.14
      issue: TWJ-847
       desc: Add Owner Field in NONCONFORM and CORRECT table.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200813a';
  res := update_begin_step(filename, '10.0.0.14');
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
		'ALTER TABLE NONCONFORM ADD OWNER VARCHAR2(8 CHAR)';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

	  BEGIN
		Execute Immediate
		'ALTER TABLE NONCONFORM_HIST ADD OWNER VARCHAR2(8 CHAR)';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE CORRECT ADD OWNER VARCHAR2(8 CHAR)';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

	  BEGIN
		Execute Immediate
		'ALTER TABLE CORRECT_HIST ADD OWNER VARCHAR2(8 CHAR)';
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
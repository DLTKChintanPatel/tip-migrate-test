/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Noah Ratzburg
       date: 04/04/2024
   versions: WEB
      issue: 
       desc: 
 New Fields: SCREEN_NAME
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o240404a';
  res := update_begin_step(filename, '10.17.7');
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
		'ALTER TABLE RI_CUSTOM_DATA ADD SCREEN_NAME VARCHAR2(80)';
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
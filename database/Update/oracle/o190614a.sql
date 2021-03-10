/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 06/14/2019
   versions: WEB
      issue: 
       desc: Add the split_from_nc field for the NC Split functionality
 New Fields: 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190614a';
  res := update_begin_step(filename, '7.10.9');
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
		'ALTER TABLE NONCONFORM ADD SPLIT_FROM_NC VARCHAR2(10 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NONCONFORM_HIST ADD SPLIT_FROM_NC VARCHAR2(10 CHAR)'; 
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
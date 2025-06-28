/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 01/12/2021
   versions: 10.0.0.15
   issue: TWJ-2801
   desc: Remove L_LIMIT_EDIT_USER_TO_CHANGE_IN column from AC_ITEM_MASTER_UI_CONFIG table 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o210112a';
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
        EXECUTE IMMEDIATE 'ALTER TABLE AC_ITEM_MASTER_UI_CONFIG DROP COLUMN L_LIMIT_EDIT_USER_TO_CHANGE_IN';
      EXCEPTION
        WHEN column_not_exists THEN
          dbms_output.put_line('skipped drop column not exists');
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
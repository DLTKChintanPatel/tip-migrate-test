/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 03/01/2024
   versions: 10.18
      issue: 2079359
       desc: Updating PARENT_MENU_ID and MODULE_SEQ columns of AC_MENU_WEB table for Consumable Transaction menu item.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  moduleSeqCnt NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	
BEGIN
  filename := 'o240301a';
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
            SELECT MAX(MODULE_SEQ) into moduleSeqCnt FROM AC_MENU_WEB WHERE MODULE_TYPE = 'GT';

            moduleSeqCnt := moduleSeqCnt +1;

            EXECUTE IMMEDIATE 'UPDATE AC_MENU_WEB SET PARENT_MENU_ID = 1156, MODULE_SEQ = ' || moduleSeqCnt || ' WHERE MENU_ID = 1155';
			EXCEPTION
				WHEN column_not_exists THEN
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
EXIT;
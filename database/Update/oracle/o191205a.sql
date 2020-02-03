/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 12/05/2019
   versions: 10.0.0.08
      issue: 38587
       desc: Add menu item control for sample adjustment
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_record_exists number := 0;
BEGIN
  filename := 'o191205a';
  res := update_begin_step(filename, '10.0.0.08');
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

		Execute Immediate
        'UPDATE AC_MENU_WEB SET MODULE_SEQ = 4 WHERE MENU_ID = 955';
		
    Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1067;
    if (v_record_exists = 0) then
  		Execute Immediate
  		'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC ) VALUES (1067, ''MD'', 3, 953, ''F'', ''frmAdjustLevel'', ''ADJUSTMENT_LEVELS'')';
    end if;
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
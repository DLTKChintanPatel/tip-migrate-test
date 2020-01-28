/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Niraj
       date: 01/16/2020
    versions: 10.0.0.09
      issue: 39179
       desc: Added missing menu item access
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o200116b';
  res := update_begin_step(filename, '10.0.0.09');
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
	  Select count(*) into v_rocord_exists from AC_MENU_WEB where MENU_ID = 1068;
	  if (v_rocord_exists = 0) then
		Execute Immediate
		'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1068, ''AC'', 69, 326, ''F'', ''frmTransactionLog'', ''TRANSACTION_LOG'')';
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
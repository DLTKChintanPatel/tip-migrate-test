/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/28/2019
    versions: WEB
      issue: 
       desc: Add RI Warning menu option
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_record_exists number := 0;
BEGIN
  filename := 'o190828a';
  res := update_begin_step(filename, '7.10.11');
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
	  Select count(*) into v_record_exists from AC_MENU_WEB where MENU_ID = 1034;
    if (v_record_exists = 0) then
      Execute Immediate 'INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) VALUES (1034, ''RI'', 99, 0, 0, 36, ''F'', ''frmRiWarning'', ''RI_WARNING'', 0, ''F'', ''ALL'', ''T'', ''F'')';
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
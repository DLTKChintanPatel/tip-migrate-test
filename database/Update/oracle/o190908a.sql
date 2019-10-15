/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/08/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: Add new menu item for TCM Notification Templates
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190908a';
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
	  Execute Immediate
	  'INSERT INTO AC_MENU (MENU_ID, MODULE_TYPE, MODULE_SEQ, MENU_COLUMN, MENU_ROW, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC, MENU_SUB_LVL, SHOW_MODAL, SUBTYPE, MASTER_BU, PORTAL_SYSTEM) SELECT 1036, ''TCM'', 15, 0, 0, 1010, ''F'', ''frmNotificationTemplate'', ''NOTIFICATION_TEMPLATE'', 0, ''F'', ''ALL'', ''T'', ''F'' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM AC_MENU WHERE MENU_ID = 1036)';
	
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
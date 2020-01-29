/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Badri for Enosis
       date: 10/09/2019
    versions: 10.0.0.06
      issue: TQ-656
       desc: Add Asset Family Option
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o191009a';
  res := update_begin_step(filename, '10.0.0.06');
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
    Select count(*) into v_rocord_exists from AC_MENU_WEB where MENU_ID = 754;
	  if (v_rocord_exists = 0) then
      Execute Immediate
      'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) SELECT 754, ''GT'', 98, 475, ''F'', ''frmGtToolFamily'', ''TOOL_FAMILY'' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM AC_MENU_WEB WHERE MENU_ID = 754)';
	  END IF;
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
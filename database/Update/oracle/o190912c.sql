/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 09/12/2019
    versions: WEB
      issue: 
       desc: Do additional cleanup on AC_MENU_WEB table
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190912c';
  res := update_begin_step(filename, '10.0.0.05');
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
	  'DELETE FROM AC_MENU_WEB WHERE MENU_ID IN (20, 36, 830, 831, 833, 835, 836, 837, 839, 840, 841, 842, 843, 844, 847, 852, 854, 859, 862, 864, 865, 866, 867, 868, 869, 870, 871, 907, 908, 909, 910, 1034)';
	  
	  Execute Immediate
	  'UPDATE AC_MENU_WEB SET PARENT_MENU_ID = 5 WHERE MENU_ID IN (24, 27)';
	  
	  Execute Immediate
	  'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) SELECT MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC FROM AC_MENU WHERE MENU_ID = 12';
	  
	  Execute Immediate
	  'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) SELECT MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC FROM AC_MENU WHERE MENU_ID = 390';
	  
	  Execute Immediate
	  'UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = REPLACE(MENU_ITEM_DESC, ''&'', '''')';
	  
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
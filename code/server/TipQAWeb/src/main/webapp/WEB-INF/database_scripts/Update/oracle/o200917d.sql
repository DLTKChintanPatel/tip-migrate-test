/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/17/2020
   versions: 10.0.0.15
      issue: TWJ-774
       desc: Adding menu item entry for APQ Task Plan Template, ADV. Product Quality, APQ Tracking, APQ PROCESS REPORT TYPE, APQ Type
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200917d';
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
        insert into ac_menu_web (menu_id, module_type, module_seq, parent_menu_id, menu_type, menu_item, menu_item_desc) 
        values (1085, 'APQ', 42, 1079, 'F', 'frmApqTaskPlanTemplates', 'Task Plan Template');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;

	BEGIN
        insert into AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	values (1086, 'APQ', 2, 1075, 'F', 'frmApqProcess', 'Adv. Product Quality');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;

	BEGIN
        insert into AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	values (1087, 'APQ', 12, 1076, 'F', 'frmApqTracking', 'APQ Tracking');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;

	BEGIN
        insert into AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	values (1088, 'APQ', 61, 1080, 'F', 'frmApqPrcessReport', 'APQ Process Report Type');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;

	BEGIN
        insert into AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	values (1089, 'APQ', 62, 1080, 'F', 'frmApqType', 'APQ Type');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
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

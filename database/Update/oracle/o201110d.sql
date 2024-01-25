/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K
       date: 10/11/2020
   versions: WEB
      issue: TWJ-1010
       desc: Add Reports menu for IP, add Reports menu items for IP and RI
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201110d';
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
            INSERT INTO AC_MENU_WEB 
            (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
             VALUES 
            (1092,    'IP',         8,          0,             'M',        '',       'Reports' );
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
              NULL;
        END;

        BEGIN
            INSERT INTO AC_MENU_WEB 
            (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM,             MENU_ITEM_DESC)
             VALUES 
            (1093,    'IP',         9,          1092,          'F',      'frmIpFirstArticleRpt', 'First Article Inspection' );
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
              NULL;
        END;

        BEGIN
            INSERT INTO AC_MENU_WEB 
            (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM,              MENU_ITEM_DESC)
             VALUES 
            (1094,    'RI',         11,          36,           'F',      'frmRiFirstArticleRpt', 'First Article Inspection' );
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
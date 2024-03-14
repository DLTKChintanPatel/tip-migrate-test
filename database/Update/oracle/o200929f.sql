/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 29/09/2020
   versions: 10.0.0.15
      issue: TWJ-1838
       desc: Moved menu item access for Category Code from CA to MD
*/

set serveroutput on;

DECLARE 
    filename varchar(10);
    res NUMBER;
    object_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
    filename := 'o200929f';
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
        --            Put all SQL statements here
        -- ----------------------------------------------------------------------

        UPDATE AC_MENU_WEB SET MODULE_TYPE = 'MD', PARENT_MENU_ID = 953, MODULE_SEQ = 5, MENU_ITEM = 'frmGCategoryCode', MENU_ITEM_DESC = 'Category Code' WHERE MENU_ID = 441 AND MODULE_TYPE = 'CA';

        UPDATE AC_MODULE_ACCESS SET MODULE_TYPE = 'MD' WHERE MENU_ID = 441 AND MODULE_TYPE = 'CA';

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        update_end_step(filename);
        commit;

        End;
    End If;
END;
/
Exit;
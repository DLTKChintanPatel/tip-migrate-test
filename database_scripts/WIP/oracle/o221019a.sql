    /*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2022
        mods by: Enosis
        date: 10/19/2022
    versions: 10.0.0.17
        issue: TWJ-8118
        desc: Add column PARENT_INVENTORY_ITEM_NUMBER to the TCM_INVENTORY and 
                TCM_INVENTORY_HIST
                
    */

    DECLARE 
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
    BEGIN
    filename := 'o221019a';
    res := update_begin_step(filename, '10.0.0.17');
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
        Execute Immediate 'ALTER TABLE TCM_INVENTORY ADD PARENT_INVENTORY_ITEM_NUMBER VARCHAR2(101 CHAR)';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;
        
        BEGIN
        Execute Immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD PARENT_INVENTORY_ITEM_NUMBER VARCHAR2(101 CHAR)';
        EXCEPTION
        WHEN column_exists THEN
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
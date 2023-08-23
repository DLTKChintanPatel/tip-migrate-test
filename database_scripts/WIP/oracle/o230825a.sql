/*
    Dev_Sql Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
    date: 08/22/2023
    versions: 10.0.0.17
    issue: 
    desc: Add USE_AM_TYPE_PASS_FAIL_CODE_REL to AM_TYPE_EXT.
*/

DECLARE 
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
    BEGIN
    filename := 'o230822a';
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
        Execute Immediate 'ALTER TABLE AM_TYPE_EXT ADD USE_AM_TYPE_PASS_FAIL_CODE_REL VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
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
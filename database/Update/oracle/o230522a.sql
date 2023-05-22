DECLARE 
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
    BEGIN
    filename := 'o230522a';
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
        Execute Immediate 'ALTER TABLE RI_SETUP ADD PROMPT_USER_FOR_COM_INP_REV VARCHAR2(1 CHAR) DEFAULT ''F'' ';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;
        
        BEGIN
        Execute Immediate 'ALTER TABLE RI_SETUP ADD FORCE_REVERSAL_COMMENT VARCHAR2(1 CHAR) DEFAULT ''F'' ';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate 'ALTER TABLE RI_RECORD_AUDIT ADD EDIT_REVERSAL_MTSN NUMBER(10,0)';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate 'ALTER TABLE RI_RECORD ADD EDIT_REVERSAL_MTSN NUMBER(10,0)';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate 'ALTER TABLE IP_TYPE_EXT ADD PROMPT_USER_FOR_COM_INP_REV VARCHAR2(1 CHAR) DEFAULT ''F'' ';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;
        
        BEGIN
        Execute Immediate 'ALTER TABLE IP_TYPE_EXT ADD FORCE_REVERSAL_COMMENT VARCHAR2(1 CHAR) DEFAULT ''F'' ';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate 'ALTER TABLE IP_RECORD_AUDIT ADD EDIT_REVERSAL_MTSN NUMBER(10,0)';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate 'ALTER TABLE IP_RECORD ADD EDIT_REVERSAL_MTSN NUMBER(10,0)';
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
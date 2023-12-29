/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 12/21/2023
   versions: 10.18
   issue: 2016684
   desc: Add REMAINING_HANDLING_LIFE_MINUTES, STORAGE_LIFE_EXPIRATION_DATE, STORAGE_LIFE_DAYS, HANDLING_LIFE_MINUTES, HANDLING_LIFE_WARNING_MINUTES in TCM_INVENTORY, TCM_INVENTORY_HIST table 
         and REMAINING_HANDLING_LIFE_MINUTES in TCM_TRANSACTION table
*/
DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o231221a';
  res := update_begin_step(filename, '10.18');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
    dbms_output.put_line(concat('execute ', filename));
    -- ----------------------------------------------------------------------
    --      Put all SQL statements here
    -- ----------------------------------------------------------------------
    BEGIN
    Execute Immediate 'ALTER TABLE TCM_INVENTORY ADD REMAINING_HANDLING_LIFE_MINUTES NUMBER(10,0) DEFAULT 0';
    EXCEPTION
    WHEN column_exists THEN
        NULL;
    END;

    BEGIN
    Execute Immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD REMAINING_HANDLING_LIFE_MINUTES NUMBER(10,0) DEFAULT 0';
    EXCEPTION
    WHEN column_exists THEN
        NULL;
    END;

    BEGIN
    Execute Immediate 'ALTER TABLE TCM_TRANSACTION ADD REMAINING_HANDLING_LIFE_MINUTES NUMBER(10,0) DEFAULT 0';
    EXCEPTION
    WHEN column_exists THEN
        NULL;
    END;



    BEGIN
    Execute Immediate 'ALTER TABLE TCM_INVENTORY ADD STORAGE_LIFE_EXPIRATION_DATE date';
    EXCEPTION
    WHEN column_exists THEN
        NULL;
    END;

    BEGIN
    Execute Immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD STORAGE_LIFE_EXPIRATION_DATE date';
    EXCEPTION
    WHEN column_exists THEN
        NULL;
    END;



    BEGIN
    Execute Immediate 'ALTER TABLE TCM_INVENTORY ADD STORAGE_LIFE_DAYES NUMBER(10,0) DEFAULT 0';
    EXCEPTION
    WHEN column_exists THEN
      NULL;
    END;

    BEGIN
    Execute Immediate 'ALTER TABLE TCM_INVENTORY ADD HANDLING_LIFE_MINUTES NUMBER(10,0)  DEFAULT 0';
    EXCEPTION
    WHEN column_exists THEN
      NULL;
    END;

    BEGIN
    Execute Immediate 'ALTER TABLE TCM_INVENTORY ADD HANDLING_LIFE_WARNING_MINUTES NUMBER(10,0)  DEFAULT 0';
    EXCEPTION
    WHEN column_exists THEN
      NULL;
    END;
    


    BEGIN
    Execute Immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD STORAGE_LIFE_DAYES NUMBER(10,0) DEFAULT 0';
    EXCEPTION
    WHEN column_exists THEN
      NULL;
    END;

    BEGIN
    Execute Immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD HANDLING_LIFE_MINUTES NUMBER(10,0) DEFAULT 0';
    EXCEPTION
    WHEN column_exists THEN
      NULL;
    END;

    BEGIN
    Execute Immediate 'ALTER TABLE TCM_INVENTORY_HIST ADD HANDLING_LIFE_WARNING_MINUTES NUMBER(10,0) DEFAULT 0';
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
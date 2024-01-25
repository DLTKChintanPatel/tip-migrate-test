/*
    Dev_Sql Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
    date: 05/19/2023
    versions: 10.0.0.17
    issue: TWJ-9525
    desc: Add SHELF_LIFE_CALC_DATE_TYPE to G_ITEM_MASTER_EXT, TCM_INVENTORY, TCM_INVENTORY_HIST
*/

DECLARE
  filename VARCHAR(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o230519a';

  res := update_begin_step(filename, '10.0.0.17');

  IF res = 1 THEN
    DBMS_OUTPUT.PUT_LINE(CONCAT('skipped ', filename));
    RETURN;
  ELSE
    BEGIN
        DBMS_OUTPUT.PUT_LINE(CONCAT('execute ', filename));
        -- ----------------------------------------------------------------------
        --			Put all SQL statements here
        -- ----------------------------------------------------------------------
        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE G_ITEM_MASTER_EXT ADD SHELF_LIFE_CALC_DATE_TYPE VARCHAR2(1) DEFAULT ''I'' NOT NULL';
            EXCEPTION
                    WHEN column_exists THEN
                        NULL;
        END;

        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY ADD SHELF_LIFE_CALC_DATE_TYPE VARCHAR2(1) DEFAULT ''I'' NOT NULL';
            EXCEPTION
                    WHEN column_exists THEN
                        NULL;
        END;

        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE TCM_INVENTORY_HIST ADD SHELF_LIFE_CALC_DATE_TYPE VARCHAR2(1) DEFAULT ''I'' NOT NULL';
            EXCEPTION
                    WHEN column_exists THEN
                        NULL;
        END;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        update_end_step(filename);
        COMMIT;
    END;
  END IF;
END;

/
EXIT;
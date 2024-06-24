/*
    Dev_Sql Database Modification SQL Script
	Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 12/05/2023
	versions: 10.18
      issue: 1991709
      desc: Add new column SUPP_HOST_ORDER_FOR_WIP, SUPP_HOST_ORDER_FOR_COMPLETED in G_BUSINESS_UNIT_EXT table
*/

DECLARE
  filename VARCHAR(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o231205a';

  res := update_begin_step(filename, '10.18');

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
            EXECUTE IMMEDIATE 'ALTER TABLE G_BUSINESS_UNIT_EXT ADD SUPP_HOST_ORDER_FOR_WIP VARCHAR2(1) DEFAULT ''F'' NOT NULL';
            EXCEPTION
                    WHEN column_exists THEN
                        NULL;
        END;

        BEGIN
            EXECUTE IMMEDIATE 'ALTER TABLE G_BUSINESS_UNIT_EXT ADD SUPP_HOST_ORDER_FOR_COMPLETED VARCHAR2(1) DEFAULT ''F'' NOT NULL';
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